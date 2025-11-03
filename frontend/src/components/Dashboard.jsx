import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RealTimeMonitor from './RealTimeMonitor';
import ForecastingChart from './ForecastingChart';
import BatteryOptimization from './BatteryOptimization';
import CostAnalysis from './CostAnalysis';
import Alerts from './Alerts';

const API_BASE_URL = 'http://localhost:8000/api';

function Dashboard() {
  const [realtimeData, setRealtimeData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [optimizationData, setOptimizationData] = useState(null);
  const [costData, setCostData] = useState(null);
  const [alertsData, setAlertsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAllData = async () => {
    try {
      setRefreshing(true);
      const response = await axios.get(`${API_BASE_URL}/dashboard`);
      
      setRealtimeData(response.data.realtime);
      setForecastData(response.data.forecast);
      setOptimizationData(response.data.optimization);
      setCostData(response.data.costs);
      setAlertsData(response.data.alerts);
      setError(null);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please check if the backend server is running.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
        <div className="text-center animate-fadeIn">
          <div className="inline-block animate-spin rounded-full h-20 w-20 border-4 border-primary-200 border-t-primary-600"></div>
          <p className="mt-6 text-gray-600 text-lg font-medium">Initializing PHOTON Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md animate-scaleIn border border-gray-100">
          <div className="text-red-500 text-center mb-4">
            <svg className="w-20 h-20 mx-auto animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchAllData}
            className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-smooth hover-lift"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 animate-slideIn">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg hover-scale transition-smooth">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">PHOTON</h1>
                <p className="text-sm text-gray-600">Energy Optimization Dashboard</p>
              </div>
            </div>
            <button
              onClick={fetchAllData}
              disabled={refreshing}
              className={`flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-medium hover:shadow-lg transition-smooth hover-lift ${
                refreshing ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              <svg className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Alerts Section */}
        {alertsData && alertsData.alerts_count > 0 && (
          <div className="animate-fadeIn">
            <Alerts alertsData={alertsData} />
          </div>
        )}

        {/* Real-time Monitoring */}
        {realtimeData && (
          <div className="animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            <RealTimeMonitor data={realtimeData} />
          </div>
        )}

        {/* Cost Analysis */}
        {costData && (
          <div className="animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <CostAnalysis data={costData} />
          </div>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Forecasting */}
          {forecastData && (
            <div className="animate-fadeIn hover-lift" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-smooth">
                <ForecastingChart data={forecastData} />
              </div>
            </div>
          )}

          {/* Battery Optimization */}
          {optimizationData && (
            <div className="animate-fadeIn hover-lift" style={{ animationDelay: '0.4s' }}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-smooth">
                <BatteryOptimization data={optimizationData} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              PHOTON © 2024 - Energy Optimization & Renewable Integration Dashboard
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-gray-500 text-xs">Powered by Machine Learning</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;
