"""
Energy demand and solar generation forecasting using Gradient Boosting
"""
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import GradientBoostingRegressor


class EnergyForecastingModel:
    def __init__(self):
        self.solar_model = None
        self.demand_model = None
        self.scaler_solar = StandardScaler()
        self.scaler_demand = StandardScaler()
        self.lookback = 24
        self.is_trained = False
    
    def train(self, historical_data):
        """
        Train the forecasting models on historical data.
        
        Args:
            historical_data: DataFrame with columns: timestamp, solar_generation, energy_demand
        """
        from ..utils.data_processing import prepare_forecasting_features
        
        # Prepare features
        X, y = prepare_forecasting_features(historical_data, lookback=self.lookback)
        
        if len(X) == 0:
            # If not enough data, train on synthetic data
            print("Insufficient historical data, training on synthetic data...")
            historical_data = self._generate_synthetic_training_data()
            X, y = prepare_forecasting_features(historical_data, lookback=self.lookback)
        
        # Split into solar and demand targets
        y_solar = y[:, 0]
        y_demand = y[:, 1]
        
        # Scale features
        X_scaled_solar = self.scaler_solar.fit_transform(X)
        X_scaled_demand = self.scaler_demand.fit_transform(X)
        
        # Train Gradient Boosting models
        self.solar_model = GradientBoostingRegressor(
            n_estimators=100,
            max_depth=5,
            learning_rate=0.1,
            random_state=42
        )
        self.solar_model.fit(X_scaled_solar, y_solar)
        
        self.demand_model = GradientBoostingRegressor(
            n_estimators=100,
            max_depth=5,
            learning_rate=0.1,
            random_state=42
        )
        self.demand_model.fit(X_scaled_demand, y_demand)
        
        self.is_trained = True
        print("Forecasting models trained successfully!")
    
    def predict(self, historical_data, hours_ahead=24):
        """
        Predict future energy demand and solar generation.
        
        Args:
            historical_data: Recent historical data (at least 24 hours)
            hours_ahead: Number of hours to forecast
            
        Returns:
            DataFrame with predictions
        """
        if not self.is_trained:
            # Train on the provided data if not already trained
            if len(historical_data) >= 48:
                self.train(historical_data)
            else:
                # Use simple forecasting for demo
                return self._simple_forecast(historical_data, hours_ahead)
        
        from ..utils.data_processing import generate_synthetic_energy_data
        
        # Get recent data for context
        recent_data = historical_data.tail(self.lookback).copy()
        
        predictions = []
        current_context = recent_data.copy()
        
        for i in range(hours_ahead):
            # Prepare features from current context
            X, _ = self._prepare_single_prediction(current_context)
            
            # Predict
            X_scaled_solar = self.scaler_solar.transform(X.reshape(1, -1))
            X_scaled_demand = self.scaler_demand.transform(X.reshape(1, -1))
            
            solar_pred = max(0, self.solar_model.predict(X_scaled_solar)[0])
            demand_pred = max(0, self.demand_model.predict(X_scaled_demand)[0])
            
            # Create timestamp for this prediction
            if len(current_context) > 0:
                next_timestamp = current_context['timestamp'].iloc[-1] + timedelta(hours=1)
            else:
                next_timestamp = datetime.now() + timedelta(hours=i+1)
            
            predictions.append({
                'timestamp': next_timestamp,
                'solar_generation': solar_pred,
                'energy_demand': demand_pred,
                'net_energy': solar_pred - demand_pred
            })
            
            # Update context for next prediction
            new_row = pd.DataFrame([predictions[-1]])
            current_context = pd.concat([current_context.tail(self.lookback-1), new_row], ignore_index=True)
        
        return pd.DataFrame(predictions)
    
    def _prepare_single_prediction(self, df):
        """Prepare features for a single prediction."""
        if len(df) < self.lookback:
            # Pad with zeros if not enough data
            padded = pd.concat([
                pd.DataFrame({
                    'solar_generation': [0] * (self.lookback - len(df)),
                    'energy_demand': [0] * (self.lookback - len(df))
                }),
                df[['solar_generation', 'energy_demand']]
            ], ignore_index=True)
        else:
            padded = df[['solar_generation', 'energy_demand']].tail(self.lookback)
        
        past_solar = padded['solar_generation'].values
        past_demand = padded['energy_demand'].values
        
        # Time features
        timestamp = df['timestamp'].iloc[-1] + timedelta(hours=1)
        hour_of_day = timestamp.hour / 24.0
        day_of_week = timestamp.weekday() / 7.0
        day_of_month = timestamp.day / 31.0
        
        features = np.concatenate([
            past_solar,
            past_demand,
            [hour_of_day, day_of_week, day_of_month]
        ])
        
        return features, None
    
    def _simple_forecast(self, historical_data, hours_ahead=24):
        """Simple moving average forecast for when model is not trained."""
        predictions = []
        
        avg_solar = historical_data['solar_generation'].tail(24).mean()
        avg_demand = historical_data['energy_demand'].tail(24).mean()
        
        # Add daily patterns
        for i in range(hours_ahead):
            timestamp = datetime.now() + timedelta(hours=i+1)
            hour = timestamp.hour
            
            # Solar generation pattern (peak at noon)
            solar_factor = max(0, np.sin((hour - 6) * np.pi / 12))**2
            solar_pred = avg_solar * solar_factor
            
            # Demand pattern (higher during day)
            demand_factor = 1 + 0.3 * max(0, np.sin((hour - 12) * np.pi / 12))**2
            demand_pred = avg_demand * demand_factor
            
            predictions.append({
                'timestamp': timestamp,
                'solar_generation': solar_pred,
                'energy_demand': demand_pred,
                'net_energy': solar_pred - demand_pred
            })
        
        return pd.DataFrame(predictions)
    
    def _generate_synthetic_training_data(self):
        """Generate synthetic training data for initial model training."""
        from ..utils.data_processing import generate_synthetic_energy_data
        return generate_synthetic_energy_data(hours=720)  # 30 days


# Singleton instance
forecasting_model = EnergyForecastingModel()

