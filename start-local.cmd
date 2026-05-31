@echo off
cd /d "%~dp0"
echo Starting YOLO local server at %date% %time% > "%~dp0local-server.cmd.log"
"C:\Program Files\nodejs\node.exe" "node_modules\next\dist\bin\next" start --port 3000 >> "%~dp0local-server.cmd.log" 2>&1
echo Server exited at %date% %time% with code %errorlevel% >> "%~dp0local-server.cmd.log"
pause
