@echo off
echo ========================================================
echo        Website Auto-Deploy Tool for GitHub
echo ========================================================
echo.
echo This script will help you upload your website to GitHub.
echo Prerequisite: You must have Git installed.
echo.

:: Check for Git installation
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not found!
    echo.
    echo Please download and install Git first:
    echo URL: https://git-scm.com/download/win
    echo.
    echo After installation, please re-run this script.
    pause
    exit
)


echo [1/5] Initializing local repository...
if not exist .git (
    git init
    echo Repository initialized.
) else (
    echo Repository already exists, skipping initialization.
)


echo.
echo [2/5] Adding all files...
git add .


echo.
echo [3/5] Committing changes...
set /p commit_msg=Enter update description (e.g., "update images"): 
if "%commit_msg%"=="" set commit_msg=Website update
git commit -m "%commit_msg%"

echo.
echo [4/5] Linking remote repository...
echo Enter your GitHub repository URL
echo (e.g., https://github.com/your-username/your-repo.git)
set /p remote_url=Repository URL: 

:: Check if remote 'origin' already exists
git remote get-url origin >nul 2>nul
if %errorlevel% neq 0 (
    git remote add origin %remote_url%
) else (
    echo Remote 'origin' already exists, updating URL...
    git remote set-url origin %remote_url%
)


echo.
echo [5/5] Pushing to GitHub (a login window may appear)...
git push -u origin master

echo.
if %errorlevel% equ 0 (
    echo =======================================================
    echo [SUCCESS] Website uploaded!
    echo Please go to your GitHub repo -> Settings -> Pages to enable it.
    echo =======================================================
) else (
    echo [FAILED] Push failed. Check your URL, network, or credentials.
    echo HINT: If your branch is not 'main', you might need to run: git push -u origin master
)

pause
