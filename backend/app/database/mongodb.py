"""
MongoDB connection and database operations
"""
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import MongoClient
import os
from datetime import datetime, timedelta


class MongoDB:
    def __init__(self):
        self.client = None
        self.db = None
        self.url = os.getenv('MONGODB_URL', 'mongodb://localhost:27017/photon')
    
    async def connect(self):
        """Connect to MongoDB."""
        try:
            self.client = AsyncIOMotorClient(self.url)
            self.db = self.client.photon
            # Verify connection
            await self.client.admin.command('ping')
            print("Connected to MongoDB successfully!")
        except Exception as e:
            print(f"Could not connect to MongoDB: {e}")
            print("Running in demo mode without database")
            self.client = None
    
    async def disconnect(self):
        """Close MongoDB connection."""
        if self.client:
            self.client.close()
    
    async def save_energy_data(self, data: dict):
        """Save energy data to database."""
        if not self.client:
            return  # Demo mode
        
        try:
            await self.db.energy_data.insert_one({
                **data,
                'created_at': datetime.now()
            })
        except Exception as e:
            print(f"Error saving energy data: {e}")
    
    async def save_forecast(self, forecast_data: dict):
        """Save forecast results to database."""
        if not self.client:
            return
        
        try:
            await self.db.forecasts.insert_one({
                **forecast_data,
                'created_at': datetime.now()
            })
        except Exception as e:
            print(f"Error saving forecast: {e}")
    
    async def save_optimization(self, optimization_data: dict):
        """Save optimization results to database."""
        if not self.client:
            return
        
        try:
            await self.db.optimizations.insert_one({
                **optimization_data,
                'created_at': datetime.now()
            })
        except Exception as e:
            print(f"Error saving optimization: {e}")
    
    async def get_recent_energy_data(self, hours=168):
        """Get recent energy data."""
        if not self.client:
            return []
        
        try:
            cutoff_time = datetime.now() - timedelta(hours=hours)
            cursor = self.db.energy_data.find({
                'timestamp': {'$gte': cutoff_time}
            }).sort('timestamp', 1)
            
            return await cursor.to_list(length=None)
        except Exception as e:
            print(f"Error fetching energy data: {e}")
            return []


# Singleton instance
mongodb = MongoDB()

