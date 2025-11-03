"""
PHOTON Energy Optimization API - Main Application
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

from .api.endpoints import router
from .database.mongodb import mongodb
from .utils.data_processing import generate_synthetic_energy_data

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="PHOTON Energy Optimization API",
    description="Energy Optimization & Renewable Integration Dashboard API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify actual origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(router, prefix="/api")


@app.on_event("startup")
async def startup_event():
    """Initialize models and database on startup."""
    print("Starting PHOTON API...")
    
    # Initialize models with synthetic data
    print("Initializing ML models...")
    synthetic_data = generate_synthetic_energy_data(hours=720)
    
    # Train forecasting model
    from .models.forecasting import forecasting_model
    forecasting_model.train(synthetic_data)
    
    # Train optimization model
    from .models.optimization import optimization_model
    optimization_model.train(synthetic_data, episodes=500)
    
    # Connect to MongoDB
    await mongodb.connect()
    
    print("PHOTON API started successfully!")


@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown."""
    await mongodb.disconnect()
    print("PHOTON API shut down")


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "Welcome to PHOTON Energy Optimization API",
        "docs": "/docs",
        "version": "1.0.0"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

