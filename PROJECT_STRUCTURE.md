# PHOTON Project Structure

## Overview

PHOTON is built with a modern microservices architecture separating backend (ML-powered API) and frontend (React dashboard).

## Directory Structure

```
Photon/
├── backend/                    # FastAPI backend with ML models
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI application entry point
│   │   ├── models/              # Machine Learning models
│   │   │   ├── __init__.py
│   │   │   ├── forecasting.py   # Gradient Boosting forecasting model
│   │   │   └── optimization.py  # Q-Learning battery optimization
│   │   ├── api/                 # API endpoints
│   │   │   ├── __init__.py
│   │   │   └── endpoints.py     # REST API endpoints
│   │   ├── database/            # Database layer
│   │   │   ├── __init__.py
│   │   │   └── mongodb.py       # MongoDB connection & operations
│   │   └── utils/               # Utility functions
│   │       ├── __init__.py
│   │       └── data_processing.py  # Data generation & processing
│   ├── requirements.txt         # Python dependencies
│   ├── .gitignore
│   └── start.sh                # Backend startup script
│
├── frontend/                   # React.js frontend dashboard
│   ├── public/
│   │   └── index.html          # HTML entry point
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Dashboard.jsx   # Main dashboard container
│   │   │   ├── RealTimeMonitor.jsx      # Live energy stats
│   │   │   ├── ForecastingChart.jsx     # Forecast visualization
│   │   │   ├── BatteryOptimization.jsx  # Battery schedule chart
│   │   │   ├── CostAnalysis.jsx         # Cost savings display
│   │   │   └── Alerts.jsx               # Alert notifications
│   │   ├── App.jsx             # Root component
│   │   ├── App.css             # App styles
│   │   ├── index.js            # React entry point
│   │   └── index.css           # Global styles (Tailwind)
│   ├── package.json            # Node.js dependencies
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   └── .gitignore
│
├── README.md                   # Main project documentation
├── QUICKSTART.md               # Quick setup guide
├── PROJECT_STRUCTURE.md        # This file
├── setup.sh                    # Automated setup script
└── .gitignore                  # Root gitignore
```

## Component Details

### Backend Components

#### `app/main.py`
- FastAPI application initialization
- CORS configuration
- Startup/shutdown event handlers
- Model initialization and training
- Database connection

#### `app/models/forecasting.py`
- Gradient Boosting-based time-series forecasting
- Solar generation prediction
- Energy demand prediction
- Feature engineering for time-series data

#### `app/models/optimization.py`
- Q-Learning RL agent for battery optimization
- State discretization
- Reward function design
- Charge/discharge scheduling

#### `app/api/endpoints.py`
- RESTful API endpoints
- Data validation with Pydantic
- Integration with ML models
- Error handling

#### `app/database/mongodb.py`
- MongoDB connection management
- Data persistence operations
- Demo mode fallback

#### `app/utils/data_processing.py`
- Synthetic data generation
- Feature preparation
- Cost calculation logic

### Frontend Components

#### `Dashboard.jsx`
- Main container component
- Data fetching and state management
- Auto-refresh mechanism
- Error handling and loading states

#### `RealTimeMonitor.jsx`
- Live energy metrics display
- Solar, demand, net energy, battery status
- Card-based UI with icons

#### `ForecastingChart.jsx`
- Chart.js integration
- 24-hour forecast visualization
- Dual-axis line chart

#### `BatteryOptimization.jsx`
- Bar chart with color-coded actions
- Charge/discharge/hold statistics
- Action legend

#### `CostAnalysis.jsx`
- Cost comparison cards
- Savings projections
- ROI indicators

#### `Alerts.jsx`
- Alert notifications
- Severity-based styling
- Category icons

## Data Flow

### Request Flow
1. User opens dashboard → `Dashboard.jsx` mounts
2. `Dashboard.jsx` fetches data from `/api/dashboard`
3. Backend processes request in `endpoints.py`
4. Models generate predictions/optimizations
5. Data returned to frontend
6. Components render visualizations

### Model Training Flow
1. Backend starts → `main.py` startup event
2. Synthetic data generated
3. Forecasting model trains on 30 days of data
4. Optimization model trains with Q-Learning
5. Models ready for predictions

## API Design

### Endpoints

| Endpoint | Method | Description | Response |
|----------|--------|-------------|----------|
| `/api/health` | GET | Health check | Status object |
| `/api/realtime` | GET | Current energy data | Real-time metrics |
| `/api/forecast` | POST | Generate forecast | Forecast array |
| `/api/optimize` | POST | Optimize battery | Schedule array |
| `/api/costs` | GET | Cost analysis | Savings data |
| `/api/alerts` | GET | Get alerts | Alert list |
| `/api/dashboard` | GET | All dashboard data | Combined data |

### Request/Response Formats

All endpoints return JSON. Example responses:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00"
}
```

## Technology Stack

### Backend
- **Framework**: FastAPI
- **ML**: Scikit-learn (Gradient Boosting), TensorFlow, NumPy, Pandas
- **Database**: MongoDB (Motor driver)
- **Validation**: Pydantic
- **Server**: Uvicorn

### Frontend
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Charts**: Chart.js + react-chartjs-2
- **HTTP**: Axios
- **Build**: Create React App

## Configuration

### Environment Variables

Backend (`.env`):
```
MONGODB_URL=mongodb://localhost:27017/photon
SECRET_KEY=your-secret-key
DEBUG=True
```

### Model Parameters

Forecasting (`forecasting.py`):
- Lookback window: 24 hours
- Gradient Boosting: 100 estimators, max_depth=5
- Features: past 24h solar/demand + time features

Optimization (`optimization.py`):
- Battery capacity: 20 kWh
- Charge/discharge rate: 5 kW
- Q-Learning: LR=0.1, gamma=0.95
- States: 10x10 discretization
- Actions: 3 (charge/hold/discharge)

## Deployment Considerations

### Production Checklist
- [ ] Set CORS origins to specific domains
- [ ] Use environment-based configuration
- [ ] Enable MongoDB for data persistence
- [ ] Implement authentication/authorization
- [ ] Add rate limiting
- [ ] Set up monitoring and logging
- [ ] Use production-grade ML models
- [ ] Enable HTTPS
- [ ] Add CI/CD pipelines

### Scaling
- Backend: Horizontal scaling with load balancer
- Frontend: CDN deployment
- Database: MongoDB replica sets
- Models: Separate inference service

## Testing

Current implementation includes:
- Synthetic data generation for testing
- Demo mode without dependencies
- Error handling and fallbacks

Future enhancements:
- Unit tests for models
- Integration tests for API
- E2E tests for frontend
- Performance benchmarks

## License

MIT License

