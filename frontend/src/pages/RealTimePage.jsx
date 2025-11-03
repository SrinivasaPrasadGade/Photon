import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RealTimeMonitor from '../components/RealTimeMonitor';
import Alerts from '../components/Alerts';

const API_BASE_URL = 'http://localhost:8000/api';

function RealTimePage() {
  const [realtimeData, setRealtimeData] = useState(null);
  const [alertsData, setAlertsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      setRefreshing(true);
      const [realtimeResponse, alertsResponse] = await Promise.all([
        axios.get(`${API_BASE_URL}/realtime`),
        axios.get(`${API_BASE_URL}/alerts`)
      ]);
      
      setRealtimeData(realtimeResponse.data);
      setAlertsData(alertsResponse.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Real-Time Energy Monitoring</h1>
            <p className="text-gray-600 text-lg">Live tracking of your energy generation, consumption, and storage</p>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-medium hover:shadow-lg transition-smooth hover-lift"
          >
            <svg className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* Alerts */}
        {alertsData && alertsData.alerts_count > 0 && (
          <div className="mb-8 animate-fadeIn">
            <Alerts alertsData={alertsData} />
          </div>
        )}

        {/* Real-time Monitor */}
        {realtimeData && (
          <div className="animate-fadeIn">
            <RealTimeMonitor data={realtimeData} />
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Real-Time Monitoring</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed">
              PHOTON's real-time monitoring provides instant visibility into your energy system. 
              Track solar generation patterns, monitor consumption demands, and observe battery storage levels 
              as they fluctuate throughout the day.
            </p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Solar Generation: Real-time output from your solar panels in kilowatt-hours</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Energy Demand: Current consumption across your building</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Net Energy: Surplus (positive) or deficit (negative) balance</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span>Battery Level: Current charge state and percentage</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RealTimePage;

