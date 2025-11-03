# PHOTON Quick Start Guide

This guide will help you get the PHOTON Energy Optimization Dashboard up and running in minutes.

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- MongoDB (optional - the app works in demo mode without it)

## Installation

### Option 1: Automated Setup (Recommended)

Run the setup script:

```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

#### Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Step 1: Start Backend Server

Open a terminal and run:

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

You should see:
```
Starting PHOTON API...
Initializing ML models...
Forecasting models trained successfully!
Battery optimization model trained successfully!
Running in demo mode without database
PHOTON API started successfully!
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### Step 2: Start Frontend Server

Open a new terminal and run:

```bash
cd frontend
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

## What You'll See

The PHOTON Dashboard provides:

1. **Real-Time Monitoring**: Live energy generation, demand, and battery status
2. **24-Hour Forecast**: ML-powered predictions of solar generation and energy demand
3. **Battery Optimization**: RL-based optimal charge/discharge schedules
4. **Cost Analysis**: Daily, monthly, and annual savings projections
5. **Alerts**: Anomaly detection and efficiency warnings

## API Endpoints

Once the backend is running, you can access:

- **Dashboard Data**: `http://localhost:8000/api/dashboard`
- **Real-time Data**: `http://localhost:8000/api/realtime`
- **Forecast**: `http://localhost:8000/api/forecast`
- **Optimization**: `http://localhost:8000/api/optimize`
- **Costs**: `http://localhost:8000/api/costs`
- **Alerts**: `http://localhost:8000/api/alerts`
- **API Docs**: `http://localhost:8000/docs`

## Demo Mode

The application runs in demo mode by default, using synthetic data. To use real data:

1. Install and start MongoDB
2. Update `backend/.env` with your MongoDB connection string:
   ```
   MONGODB_URL=mongodb://localhost:27017/photon
   ```
3. Restart the backend server

## Troubleshooting

### Backend Issues

- **Port 8000 already in use**: Change the port in `uvicorn app.main:app --reload --port 8001`
- **Module import errors**: Make sure you activated the virtual environment
- **ML model errors**: The models train automatically on startup using synthetic data

### Frontend Issues

- **Port 3000 already in use**: React will prompt you to use a different port
- **Cannot connect to backend**: Make sure the backend is running on port 8000
- **Missing dependencies**: Run `npm install` again in the frontend directory

## Features Overview

### Forecasting
- Uses Gradient Boosting for time-series forecasting
- Predicts solar generation and energy demand
- Accounts for daily patterns and seasonality

### Battery Optimization
- Uses Q-Learning (Reinforcement Learning)
- Learns optimal charge/discharge patterns
- Maximizes cost savings during peak hours

### Cost Analysis
- Compares baseline vs optimized costs
- Calculates ROI and savings projections
- Based on Indian electricity tariff structure

### Alerts System
- Detects high energy demand periods
- Monitors solar generation efficiency
- Identifies battery optimization opportunities

## Next Steps

1. **Customize**: Modify energy parameters in `backend/app/models/optimization.py`
2. **Integrate**: Connect to real IoT sensors using the API endpoints
3. **Scale**: Deploy to cloud for multiple housing complexes
4. **Extend**: Add more ML models or features

## Support

For issues or questions, refer to the main README.md or open an issue on GitHub.

