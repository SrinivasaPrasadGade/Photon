#!/bin/bash

# Start backend server
echo "Starting PHOTON Backend Server..."
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

