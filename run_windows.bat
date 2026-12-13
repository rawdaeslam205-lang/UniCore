@echo off
cd /d "%~dp0"
<<<<<<< HEAD
if not exist node_modules (
  echo Installing dependencies...
  npm install
)
npm run dev
=======
python -m pip install -r backend\requirements.txt
python backend\app.py
>>>>>>> bae4db7be5a608edfa345f44005c016d2cd123e9
pause
