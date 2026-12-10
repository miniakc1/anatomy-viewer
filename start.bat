@echo off
rem Serves this folder locally (GLB models cannot load from file://) and opens the viewer.
cd /d "%~dp0"
start "" http://localhost:8765/
python -m http.server 8765 --bind 127.0.0.1
