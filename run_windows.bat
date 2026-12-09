@echo off
cd /d "%~dp0"
python -m pip install -r backend\requirements.txt
python backend\app.py
pause
