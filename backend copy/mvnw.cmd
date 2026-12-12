@echo off
setlocal enabledelayedexpansion

if not defined JAVA_HOME (
    for %%D in (
        "C:\Program Files\Eclipse Adoptium"
        "C:\Program Files\Java"
        "C:\Program Files\Microsoft"
        "C:\Program Files\Amazon Corretto"
        "C:\Program Files\Zulu"
    ) do (
        if exist %%D (
            for /f "delims=" %%J in ('dir /b /ad /o-n %%D\jdk* 2^>nul') do (
                if not defined JAVA_HOME (
                    set "JAVA_HOME=%%~D\%%J"
                )
            )
        )
    )
)

if not defined JAVA_HOME (
    where java >nul 2>&1
    if errorlevel 1 (
        echo ERROR: Java JDK 17+ was not found. Please install Eclipse Temurin JDK 17.
        exit /b 1
    )
)

"%~dp0tools\apache-maven-3.9.9\bin\mvn.cmd" %*
