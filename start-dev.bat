@echo off
echo ========================================
echo   Gestion des Taches - Mode Developpement
echo ========================================
echo.

echo Demarrage du backend...
start "Backend Server" cmd /k "npm start"

echo Attente de 3 secondes...
timeout /t 3 /nobreak > nul

echo Demarrage du frontend...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo   Serveurs demarres !
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:3000
echo ========================================
echo.
echo Appuyez sur une touche pour fermer cette fenetre...
pause > nul