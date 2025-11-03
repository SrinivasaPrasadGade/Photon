# PHOTON - Energy Optimization & Renewable Integration Dashboard

PHOTON is an intelligent energy management system designed for urban Indian residential complexes with solar panels and battery storage. The solution leverages Machine Learning (Gradient Boosting forecasting) and Reinforcement Learning (Q-Learning/DQN) to optimize energy consumption, reduce costs, and maximize renewable energy usage.

## Features

1. **Forecasting**: ML predicts short- and medium-term energy demand and solar generation
2. **Battery Optimization**: RL-based engine schedules optimal charging/discharging
3. **Real-time Monitoring**: Unified dashboard shows live power flow and battery status
4. **Cost Analysis**: Displays cost savings compared to baseline with ROI metrics
5. **Alerts & Efficiency**: Detects anomalies and inefficiencies in energy use

## Tech Stack

### Backend
- **API**: FastAPI
- **ML Framework**: Scikit-learn (Gradient Boosting), TensorFlow
- **RL**: Q-Learning/DQN implementation
- **Database**: MongoDB
- **Data Processing**: Pandas, NumPy

### Frontend
- **Framework**: React.js
- **Styling**: Tailwind CSS
- **Visualization**: Chart.js

## Project Structure

```
Photon/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI application
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── forecasting.py   # Gradient Boosting forecasting model
│   │   │   └── optimization.py  # RL battery optimization
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   └── endpoints.py     # API endpoints
│   │   ├── database/
│   │   │   ├── __init__.py
│   │   │   └── mongodb.py       # MongoDB connection
│   │   └── utils/
│   │       ├── __init__.py
│   │       └── data_processing.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── RealTimeMonitor.jsx
│   │   │   ├── ForecastingChart.jsx
│   │   │   ├── BatteryOptimization.jsx
│   │   │   ├── CostAnalysis.jsx
│   │   │   └── Alerts.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
├── ml_models/
│   ├── train_forecasting.py
│   └── train_optimization.py
└── README.md
```

## Installation & Setup

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Setup

```bash
cd frontend
npm install
```

### MongoDB Setup

Make sure MongoDB is installed and running on your system, or use MongoDB Atlas.

## Running the Application

### Start Backend Server

```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

### Start Frontend Server

```bash
cd frontend
npm start
```

The application will be available at `http://localhost:3000`

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/realtime` - Get real-time energy data
- `POST /api/forecast` - Generate energy demand and solar generation forecasts
- `POST /api/optimize` - Get battery optimization schedule
- `GET /api/costs` - Get cost analysis and savings
- `GET /api/alerts` - Get alerts and anomalies

## License

MIT License

