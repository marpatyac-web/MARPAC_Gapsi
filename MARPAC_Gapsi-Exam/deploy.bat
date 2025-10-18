@echo off
echo Starting Gapsi Exam FullStack (Backend + Frontend) ... MARPAC ...

:: Inicia backend en nueva ventana
start cmd /k "cd backend && npm install && npm start"

:: Espera unos segundos para que el backend inicie
timeout /t 5

:: Abre el navegador apuntando al backend
start http://localhost:4000/api/welcome

:: Inicia frontend en nueva ventana
start cmd /k "cd frontend\gapsi-frontend && npm install && npm start"

echo Both servers are starting...
pause
