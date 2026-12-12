@echo off
echo ===================================================
echo Starting Lanka Transit Services Website (Port 8080)
echo ===================================================
cd /d "%~dp0"
call mvnw.cmd spring-boot:run
