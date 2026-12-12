@echo off
setlocal
echo ===================================================
echo Starting Lanka Transit Services Website
echo URL: http://localhost:8080
echo ===================================================

set "JAVA_EXE="
if defined JAVA_HOME (
    if exist "%JAVA_HOME%\bin\java.exe" set "JAVA_EXE=%JAVA_HOME%\bin\java.exe"
)
if not defined JAVA_EXE (
    where java >nul 2>&1
    if not errorlevel 1 set "JAVA_EXE=java"
)
if not defined JAVA_EXE (
    for %%D in (
        "C:\Program Files\Eclipse Adoptium"
        "C:\Program Files\Java"
        "C:\Program Files\Microsoft"
        "C:\Program Files\Amazon Corretto"
        "C:\Program Files\Zulu"
    ) do (
        if exist %%D (
            for /f "delims=" %%J in ('dir /b /ad /o-n %%D\jdk* 2^>nul') do (
                if not defined JAVA_EXE (
                    if exist "%%~D\%%J\bin\java.exe" set "JAVA_EXE=%%~D\%%J\bin\java.exe"
                )
            )
        )
    )
)

if not defined JAVA_EXE (
    echo ERROR: Java 17+ is required to run Lanka Transit Services.
    echo Install Eclipse Temurin JDK 17: winget install EclipseAdoptium.Temurin.17.JDK
    pause
    exit /b 1
)

start "" http://localhost:8080
"%JAVA_EXE%" -jar "%~dp0backend copy\target\system-1.0.0.jar"
