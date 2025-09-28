@echo off
echo ========================================
echo   Demarrage de l'application
echo ========================================

echo Demarrage du backend...
start "Backend" cmd /k "cd devoir_tache && npm start"

timeout /t 3 /nobreak > nul

echo Demarrage du frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo ========================================
echo   Application demarree !
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:3000
echo ========================================