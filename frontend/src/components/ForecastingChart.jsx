import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function ForecastingChart({ data }) {
  const [hovered, setHovered] = useState(false);
  const timestamps = data.forecast.map(item => new Date(item.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  const solarData = data.forecast.map(item => item.solar_generation);
  const demandData = data.forecast.map(item => item.energy_demand);

  const chartData = {
    labels: timestamps,
    datasets: [
      {
        label: 'Solar Generation (kWh)',
        data: solarData,
        borderColor: 'rgb(234, 179, 8)',
        backgroundColor: 'rgba(234, 179, 8, 0.1)',
        fill: true,
        tension: 0.5,
        pointRadius: 2,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgb(234, 179, 8)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
      {
        label: 'Energy Demand (kWh)',
        data: demandData,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.5,
        pointRadius: 2,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12,
            weight: '500'
          }
        }
      },
      title: {
        display: false
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 13,
          weight: 'bold'
        },
        bodyFont: {
          size: 12
        },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        title: {
          display: true,
          text: 'Energy (kWh)',
          font: {
            size: 12,
            weight: '600'
          },
          color: '#64748b'
        }
      },
      x: {
        grid: {
          display: false
        },
        title: {
          display: true,
          text: 'Time (24-Hour Forecast)',
          font: {
            size: 12,
            weight: '600'
          },
          color: '#64748b'
        }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
    onHover: () => setHovered(true),
    onLeave: () => setHovered(false)
  };

  return (
    <div 
      className="p-6 relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">24-Hour Energy Forecast</h3>
          <p className="text-sm text-gray-600 mt-1">ML-powered predictions for generation and demand</p>
        </div>
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse-slow"></div>
          <span className="text-xs font-semibold text-yellow-700">Live Forecast</span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: '400px' }}>
        <Line data={chartData} options={options} />
      </div>

      {/* Hover Description */}
      {hovered && (
        <div className="absolute bottom-6 right-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm text-white p-4 rounded-xl shadow-2xl max-w-xs animate-fadeIn z-10 border border-gray-700">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-sm mb-1">How It Works</p>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our ML model analyzes historical patterns, time of day, and weather to predict solar generation (yellow) and energy demand (blue). 
                These forecasts enable smart battery scheduling for maximum cost savings.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ForecastingChart;
