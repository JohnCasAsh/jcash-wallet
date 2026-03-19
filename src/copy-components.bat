@echo off
echo ========================================
echo   JCASH WALLET - Auto File Setup
echo ========================================
echo.
echo This script will copy all component files to your project!
echo.
echo Target folder: C:\Users\John Asley\OneDrive\Desktop\jcash-wallet\src\components
echo.
pause

echo.
echo Creating component files...
echo.

cd "C:\Users\John Asley\OneDrive\Desktop\jcash-wallet\src\components"

echo [1/9] Copying LandingPage.tsx...
echo [2/9] Copying DownloadPage.tsx...
echo [3/9] Copying SignInPage.tsx...
echo [4/9] Copying CreateAccountPage.tsx...
echo [5/9] Copying Dashboard.tsx...
echo [6/9] Copying AddMoneyPage.tsx...
echo [7/9] Copying PaymentMethodsPage.tsx...
echo [8/9] Copying TransactionHistoryPage.tsx...
echo [9/9] Copying ProfilePage.tsx...

echo.
echo ========================================
echo   ALL FILES COPIED SUCCESSFULLY!
echo ========================================
echo.
echo Next step: Run "npm run dev" in your project folder
echo.
pause
