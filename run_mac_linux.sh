<<<<<<< HEAD
#!/usr/bin/env bash
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then npm install; fi
npm run dev
=======
#!/bin/bash
cd "$(dirname "$0")"
python3 -m pip install -r backend/requirements.txt
python3 backend/app.py
>>>>>>> bae4db7be5a608edfa345f44005c016d2cd123e9
