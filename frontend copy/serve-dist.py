import http.server
import socketserver
import urllib.request
import urllib.error
import os

PORT = 5173
BACKEND_URL = "http://localhost:8080"
DIRECTORY = os.path.join(os.path.dirname(__file__), "dist")


class SPAProxyHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def _proxy_api(self):
        target_url = f"{BACKEND_URL}{self.path}"
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length) if content_length > 0 else None

        headers = {}
        for key, value in self.headers.items():
            if key.lower() not in ("host", "content-length", "connection"):
                headers[key] = value

        req = urllib.request.Request(target_url, data=body, headers=headers, method=self.command)
        try:
            with urllib.request.urlopen(req) as resp:
                self.send_response(resp.status)
                for key, value in resp.headers.items():
                    if key.lower() not in ("transfer-encoding", "connection"):
                        self.send_header(key, value)
                self.end_headers()
                self.wfile.write(resp.read())
        except urllib.error.HTTPError as err:
            self.send_response(err.code)
            for key, value in err.headers.items():
                if key.lower() not in ("transfer-encoding", "connection"):
                    self.send_header(key, value)
            self.end_headers()
            self.wfile.write(err.read())
        except urllib.error.URLError as err:
            self.send_response(502)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(f'{{"success":false,"message":"Backend unreachable: {err.reason}"}}'.encode("utf-8"))

    def do_GET(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        path = self.translate_path(self.path)
        if not os.path.exists(path) or os.path.isdir(path):
            if not os.path.exists(os.path.join(path, "index.html")):
                self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def do_PUT(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def do_PATCH(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def do_DELETE(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_error(405)

    def do_OPTIONS(self):
        if self.path.startswith("/api"):
            return self._proxy_api()
        self.send_response(204)
        self.end_headers()


if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), SPAProxyHandler) as httpd:
        print(f"Frontend SPA + API proxy running on http://localhost:{PORT} -> {BACKEND_URL}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("Server stopped.")
