#!/bin/bash
cd "$(dirname "$0")"
python3 -m pip install -r backend/requirements.txt
python3 backend/app.py
