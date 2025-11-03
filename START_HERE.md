# 🚀 PHOTON - Start Here!

Welcome to **PHOTON**, an intelligent Energy Optimization & Renewable Integration Dashboard for urban residential complexes with solar panels and battery storage.

## ⚡ Quick Start

### 1. Run Setup (One Time)

```bash
./setup.sh
```

This will install all dependencies for both backend and frontend.

### 2. Start Backend

```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

**Expected Output:**
```
Starting PHOTON API...
Initializing ML models...
Forecasting models trained successfully!
Battery optimization model trained successfully!
PHOTON API started successfully!
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### 3. Start Frontend (New Terminal)

```bash
cd frontend
npm start
```

The dashboard will automatically open at **http://localhost:3000**

## 🎯 What You'll See

### Real-Time Monitoring Dashboard
- ⚡ Live solar generation, energy demand, and battery status
- 📊 Color-coded metrics for instant insights
- 🔄 Auto-refresh every 30 seconds

### Intelligent Forecasting
- 🤖 ML-powered 24-hour predictions
- 📈 Solar generation and demand forecasts
- 📉 Gradient Boosting-based time-series analysis

### Battery Optimization
- 🧠 RL-based optimal charge/discharge schedules
- 🎯 Q-Learning agent for maximum savings
- 📊 Visual schedule with action statistics

### Cost Analysis
- 💰 Daily, monthly, and annual savings projections
- 📊 ROI calculations
- 💵 Cost comparison (baseline vs optimized)

### Smart Alerts
- ⚠️ Anomaly detection
- 🔔 Efficiency warnings
- 📢 Real-time notifications

## 🏗️ Architecture

```
┌─────────────────┐
│  React Frontend │◄──────┐
│   Dashboard     │       │
└────────┬────────┘       │
         │                │
         ▼                │
┌─────────────────┐       │
│   FastAPI       │       │
│   Backend       │       │
└────────┬────────┘       │
         │                │
    ┌────┴────┐           │
    │         │           │
    ▼         ▼           │
    ┌────────┐ ┌──────────┐  │
│Gradient│ │Q-Learning│  │
│ Boosting│ │Optimize  │  │
└────────┘ └──────────┘  │
    │         │           │
    └────┬────┘           │
         ▼                │
┌─────────────────┐       │
│  MongoDB        │       │
│  (Optional)     │       │
└─────────────────┘       │
                          │
    ┌─────────────────────┘
    │
    ▼
┌─────────────────┐
│ Synthetic Data  │
│   Generator     │
└─────────────────┘
```

## 🔧 Tech Stack

### Backend
- **FastAPI** - Modern, fast Python API framework
- **Gradient Boosting** - ML forecasting model
- **Q-Learning** - RL battery optimization
- **MongoDB** - Optional data persistence
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Chart.js** - Data visualization
- **Axios** - HTTP client

## 📚 Documentation

- **README.md** - Full project documentation
- **QUICKSTART.md** - Detailed setup guide
- **PROJECT_STRUCTURE.md** - Architecture and code organization

## 🎓 Features Explained

### 1. Forecasting (Gradient Boosting)
Predicts solar generation and energy demand using historical patterns, weather data, and time-based features.

### 2. Battery Optimization (Q-Learning)
Reinforcement Learning agent learns optimal battery charge/discharge strategies to maximize cost savings during peak hours.

### 3. Real-Time Monitoring
Live metrics from sensors (or synthetic data in demo mode) displayed in an intuitive dashboard.

### 4. Cost Analysis
Calculates potential savings by comparing baseline grid consumption vs optimized battery-assisted consumption.

### 5. Alerts System
Detects anomalies like high demand, low generation, and battery inefficiencies.

## 🐛 Troubleshooting

**Backend won't start:**
- Check Python version: `python3 --version` (need 3.8+)
- Activate venv: `source venv/bin/activate`
- Reinstall dependencies: `pip install -r requirements.txt`

**Frontend won't start:**
- Check Node version: `node --version` (need 16+)
- Reinstall dependencies: `npm install`

**Can't connect to backend:**
- Verify backend is running on port 8000
- Check `frontend/src/components/Dashboard.jsx` for API_BASE_URL

**No data showing:**
- App runs in demo mode with synthetic data
- Data refreshes every 30 seconds
- Check browser console for errors

## 🔌 API Endpoints

- `GET /api/health` - Health check
- `GET /api/dashboard` - All dashboard data
- `GET /api/realtime` - Current energy metrics
- `POST /api/forecast` - Generate predictions
- `POST /api/optimize` - Battery optimization
- `GET /api/costs` - Cost analysis
- `GET /api/alerts` - Alert notifications

See **http://localhost:8000/docs** for interactive API documentation.

## 🚦 Next Steps

1. ✅ Run the application and explore the dashboard
2. 📊 Review the ML models and their predictions
3. 🔄 Connect to real IoT sensors
4. 🌐 Deploy to cloud (Heroku, AWS, etc.)
5. 🎯 Customize for your housing complex

## 📧 Support

For questions or issues:
- Check the README.md for detailed documentation
- Review QUICKSTART.md for setup help
- Examine PROJECT_STRUCTURE.md for code organization

---

**Built with ❤️ using FastAPI, React, and Machine Learning**

