"""
Data processing utilities for PHOTON
"""
import numpy as np
import pandas as pd
from datetime import datetime, timedelta


def generate_synthetic_energy_data(hours=168):
    """
    Generate synthetic energy data for demonstration purposes.
    In production, this would fetch real-time data from sensors.
    
    Args:
        hours: Number of hours of data to generate
        
    Returns:
        DataFrame with energy data
    """
    timestamps = pd.date_range(start=datetime.now(), periods=hours, freq='h')
    
    # Solar generation (peak during day, zero at night)
    hours_of_day = np.array([t.hour for t in timestamps])
    solar_generation = np.maximum(0, 5 * np.sin((hours_of_day - 6) * np.pi / 12))**2
    solar_generation = solar_generation + np.random.normal(0, 0.5, len(solar_generation))
    solar_generation = np.maximum(0, solar_generation)
    
    # Energy demand (higher during day, lower at night)
    base_demand = 8
    demand = base_demand + 3 * np.sin((hours_of_day - 12) * np.pi / 12)**2
    demand = demand + np.random.normal(0, 1, len(demand))
    demand = np.maximum(0, demand)
    
    # Net energy (generation - demand)
    net_energy = solar_generation - demand
    
    # Battery state (simplified)
    battery_capacity = 20  # kWh
    battery_state = np.clip(
        np.cumsum(net_energy) * 0.8,  # 80% efficiency
        0,
        battery_capacity
    )
    
    data = pd.DataFrame({
        'timestamp': timestamps,
        'solar_generation': solar_generation,
        'energy_demand': demand,
        'net_energy': net_energy,
        'battery_level': battery_state
    })
    
    return data


def prepare_forecasting_features(df, lookback=24):
    """
    Prepare features for time-series forecasting.
    
    Args:
        df: DataFrame with time-series data
        lookback: Number of hours to look back
        
    Returns:
        X, y arrays for training
    """
    X = []
    y = []
    
    for i in range(lookback, len(df)):
        # Past values
        past_solar = df['solar_generation'].iloc[i-lookback:i].values
        past_demand = df['energy_demand'].iloc[i-lookback:i].values
        
        # Time features
        timestamp = df['timestamp'].iloc[i]
        hour_of_day = timestamp.hour / 24.0
        day_of_week = timestamp.weekday() / 7.0
        day_of_month = timestamp.day / 31.0
        
        features = np.concatenate([
            past_solar,
            past_demand,
            [hour_of_day, day_of_week, day_of_month]
        ])
        
        X.append(features)
        y.append([df['solar_generation'].iloc[i], df['energy_demand'].iloc[i]])
    
    return np.array(X), np.array(y)


def calculate_cost_savings(forecast_data, optimization_schedule, base_cost_per_kwh=6.0):
    """
    Calculate cost savings from battery optimization.
    
    Args:
        forecast_data: DataFrame with forecasted values
        optimization_schedule: Array of battery actions (charge/discharge/hold)
        base_cost_per_kwh: Base electricity cost in INR per kWh
        
    Returns:
        Dictionary with cost analysis
    """
    # Peak hours (typically 6 PM - 10 PM)
    peak_hours = forecast_data['timestamp'].dt.hour.isin(range(18, 22))
    peak_cost_multiplier = 1.5  # 50% higher during peak
    
    # Calculate grid import without optimization
    baseline_import = np.maximum(0, forecast_data['energy_demand'] - forecast_data['solar_generation'])
    
    # Calculate grid import with optimization
    optimized_import = baseline_import.copy()
    for i, action in enumerate(optimization_schedule):
        if i < len(optimized_import):
            if action == 'discharge' and forecast_data['battery_level'].iloc[i] > 2:
                optimized_import[i] = max(0, optimized_import[i] - 5)  # Discharge 5 kWh
    
    # Cost calculation
    baseline_cost = np.where(
        peak_hours,
        baseline_import * base_cost_per_kwh * peak_cost_multiplier,
        baseline_import * base_cost_per_kwh
    ).sum()
    
    optimized_cost = np.where(
        peak_hours,
        optimized_import * base_cost_per_kwh * peak_cost_multiplier,
        optimized_import * base_cost_per_kwh
    ).sum()
    
    savings = baseline_cost - optimized_cost
    
    return {
        'baseline_cost': baseline_cost,
        'optimized_cost': optimized_cost,
        'savings': savings,
        'savings_percentage': (savings / baseline_cost * 100) if baseline_cost > 0 else 0,
        'monthly_savings': savings * 30,
        'annual_savings': savings * 365
    }

