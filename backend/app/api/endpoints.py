"""
FastAPI endpoints for PHOTON
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, timedelta
import pandas as pd

from ..models.forecasting import forecasting_model
from ..models.optimization import optimization_model
from ..utils.data_processing import (
    generate_synthetic_energy_data,
    calculate_cost_savings
)
from ..database.mongodb import mongodb

router = APIRouter()


class ForecastRequest(BaseModel):
    hours_ahead: int = 24
    use_real_data: bool = False


class OptimizationRequest(BaseModel):
    initial_battery_level: Optional[float] = None


@router.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": "PHOTON Energy Optimization API",
        "timestamp": datetime.now().isoformat()
    }


@router.get("/realtime")
async def get_realtime_data():
    """Get real-time energy data."""
    # Generate synthetic real-time data
    data = generate_synthetic_energy_data(hours=24)
    latest = data.iloc[-1].to_dict()
    
    return {
        "timestamp": latest['timestamp'].isoformat(),
        "solar_generation": round(latest['solar_generation'], 2),
        "energy_demand": round(latest['energy_demand'], 2),
        "net_energy": round(latest['net_energy'], 2),
        "battery_level": round(latest['battery_level'], 2),
        "battery_percentage": round(latest['battery_level'] / 20 * 100, 2)
    }


@router.post("/forecast")
async def generate_forecast(request: ForecastRequest):
    """Generate energy demand and solar generation forecasts."""
    try:
        # Get or generate historical data
        if request.use_real_data and mongodb.client:
            historical_data = await mongodb.get_recent_energy_data(hours=168)
            if historical_data:
                df = pd.DataFrame(historical_data)
            else:
                df = generate_synthetic_energy_data(hours=168)
        else:
            df = generate_synthetic_energy_data(hours=168)
        
        # Generate forecast
        forecast = forecasting_model.predict(df, hours_ahead=request.hours_ahead)
        
        # Format response
        forecast_list = []
        for _, row in forecast.iterrows():
            forecast_list.append({
                "timestamp": row['timestamp'].isoformat(),
                "solar_generation": round(row['solar_generation'], 2),
                "energy_demand": round(row['energy_demand'], 2),
                "net_energy": round(row['net_energy'], 2)
            })
        
        return {
            "forecast_hours": request.hours_ahead,
            "forecast": forecast_list,
            "generated_at": datetime.now().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Forecast generation failed: {str(e)}")


@router.post("/optimize")
async def optimize_battery(request: OptimizationRequest):
    """Get battery optimization schedule."""
    try:
        # Get forecast data
        forecast_df = generate_synthetic_energy_data(hours=48)
        forecast = forecasting_model.predict(forecast_df, hours_ahead=24)
        
        # Generate optimization schedule
        initial_level = request.initial_battery_level if request.initial_battery_level else 10.0
        schedule = optimization_model.optimize(forecast, initial_level)
        
        # Format response with battery state simulation
        battery_state = initial_level
        optimization_results = []
        
        for i, (_, row) in enumerate(forecast.iterrows()):
            action = schedule[i] if i < len(schedule) else 'hold'
            
            # Simulate battery state changes
            if action == 'charge' and row['net_energy'] > 0:
                battery_state = min(20.0, battery_state + min(5.0, row['net_energy']) * 0.9)
            elif action == 'discharge':
                battery_state = max(0.0, battery_state - 5.0)
            
            optimization_results.append({
                "timestamp": row['timestamp'].isoformat(),
                "recommended_action": action,
                "battery_level": round(battery_state, 2),
                "battery_percentage": round(battery_state / 20 * 100, 2),
                "solar_generation": round(row['solar_generation'], 2),
                "energy_demand": round(row['energy_demand'], 2),
                "net_energy": round(row['net_energy'], 2)
            })
        
        return {
            "optimization_hours": len(optimization_results),
            "initial_battery_level": initial_level,
            "schedule": optimization_results,
            "generated_at": datetime.now().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Optimization failed: {str(e)}")


@router.get("/costs")
async def get_cost_analysis():
    """Get cost analysis and savings."""
    try:
        # Get forecast and optimization data
        forecast_df = generate_synthetic_energy_data(hours=48)
        forecast = forecasting_model.predict(forecast_df, hours_ahead=24)
        
        initial_level = 10.0
        schedule = optimization_model.optimize(forecast, initial_level)
        
        # Calculate costs
        cost_data = calculate_cost_savings(
            forecast,
            schedule,
            base_cost_per_kwh=6.0
        )
        
        return {
            "baseline_cost": round(cost_data['baseline_cost'], 2),
            "optimized_cost": round(cost_data['optimized_cost'], 2),
            "savings": round(cost_data['savings'], 2),
            "savings_percentage": round(cost_data['savings_percentage'], 2),
            "monthly_savings": round(cost_data['monthly_savings'], 2),
            "annual_savings": round(cost_data['annual_savings'], 2),
            "currency": "INR",
            "calculated_at": datetime.now().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cost analysis failed: {str(e)}")


@router.get("/alerts")
async def get_alerts():
    """Get alerts and anomalies."""
    try:
        # Generate some alerts based on data analysis
        data = generate_synthetic_energy_data(hours=168)
        alerts = []
        
        # Check for high energy demand
        high_demand = data[data['energy_demand'] > 12]
        if len(high_demand) > 0:
            alerts.append({
                "type": "warning",
                "category": "high_demand",
                "message": f"High energy demand detected: {len(high_demand)} instances above 12 kWh",
                "severity": "medium",
                "timestamp": datetime.now().isoformat()
            })
        
        # Check for low solar generation
        low_solar = data[data['solar_generation'] < 1]
        if len(low_solar) > 10:
            alerts.append({
                "type": "info",
                "category": "low_generation",
                "message": f"Low solar generation detected: {len(low_solar)} instances below 1 kWh",
                "severity": "low",
                "timestamp": datetime.now().isoformat()
            })
        
        # Check battery efficiency
        battery_efficiency = data['battery_level'].tail(24).std()
        if battery_efficiency < 2:
            alerts.append({
                "type": "warning",
                "category": "battery_efficiency",
                "message": "Battery utilization could be improved",
                "severity": "low",
                "timestamp": datetime.now().isoformat()
            })
        
        return {
            "alerts_count": len(alerts),
            "alerts": alerts,
            "fetched_at": datetime.now().isoformat()
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Alerts generation failed: {str(e)}")


@router.get("/dashboard")
async def get_dashboard_data():
    """Get all dashboard data in one call."""
    try:
        # Get all required data
        realtime = await get_realtime_data()
        forecast_data = await generate_forecast(ForecastRequest(hours_ahead=24))
        optimization_data = await optimize_battery(OptimizationRequest(initial_battery_level=10.0))
        costs_data = await get_cost_analysis()
        alerts_data = await get_alerts()
        
        return {
            "realtime": realtime,
            "forecast": forecast_data,
            "optimization": optimization_data,
            "costs": costs_data,
            "alerts": alerts_data
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Dashboard data generation failed: {str(e)}")

