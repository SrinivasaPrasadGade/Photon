import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function BatteryOptimization({ data }) {
  const [hovered, setHovered] = useState(false);
  
  // Process data for chart
  const timestamps = data.schedule.slice(0, 12).map(item => 
    new Date(item.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  );
  
  const batteryLevels = data.schedule.slice(0, 12).map(item => item.battery_level);
  const actions = data.schedule.slice(0, 12).map(item => {
    if (item.recommended_action === 'charge') return 1;
    if (item.recommended_action === 'discharge') return -1;
    return 0;
  });

  const chartData = {
    labels: timestamps,
    datasets: [
      {
        label: 'Battery Level (%)',
        data: batteryLevels.map(level => (level / 20) * 100),
        backgroundColor: actions.map(action => 
          action === 1 ? 'rgba(34, 197, 94, 0.8)' : 
          action === -1 ? 'rgba(239, 68, 68, 0.8)' : 
          'rgba(107, 114, 128, 0.8)'
        ),
        borderColor: actions.map(action => 
          action === 1 ? 'rgb(34, 197, 94)' : 
          action === -1 ? 'rgb(239, 68, 68)' : 
          'rgb(107, 114, 128)'
        ),
        borderWidth: 1,
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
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
        cornerRadius: 8,
        callbacks: {
          afterLabel: function(context) {
            const index = context.dataIndex;
            const action = data.schedule[index].recommended_action;
            return `Action: ${action.toUpperCase()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        title: {
          display: true,
          text: 'Battery Level (%)',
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
          text: 'Time (Next 12 Hours)',
          font: {
            size: 12,
            weight: '600'
          },
          color: '#64748b'
        }
      }
    },
    onHover: () => setHovered(true),
    onLeave: () => setHovered(false)
  };

  const actionStats = {
    charge: data.schedule.filter(item => item.recommended_action === 'charge').length,
    discharge: data.schedule.filter(item => item.recommended_action === 'discharge').length,
    hold: data.schedule.filter(item => item.recommended_action === 'hold').length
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
          <h3 className="text-xl font-bold text-gray-900">Battery Optimization</h3>
          <p className="text-sm text-gray-600 mt-1">RL-based optimal charge/discharge schedule</p>
        </div>
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg border border-purple-200">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse-slow"></div>
          <span className="text-xs font-semibold text-purple-700">AI Optimized</span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: '400px' }}>
        <Bar data={chartData} options={options} />
      </div>
      
      {/* Action Statistics */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 text-center border border-green-200">
          <div className="text-3xl font-bold text-green-600 tabular-nums">{actionStats.charge}</div>
          <div className="text-sm text-green-700 font-medium mt-1">Charge Cycles</div>
          <div className="text-xs text-green-600 mt-1">Store energy</div>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-4 text-center border border-red-200">
          <div className="text-3xl font-bold text-red-600 tabular-nums">{actionStats.discharge}</div>
          <div className="text-sm text-red-700 font-medium mt-1">Discharge Cycles</div>
          <div className="text-xs text-red-600 mt-1">Use stored</div>
        </div>
        <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-4 text-center border border-gray-200">
          <div className="text-3xl font-bold text-gray-600 tabular-nums">{actionStats.hold}</div>
          <div className="text-sm text-gray-700 font-medium mt-1">Hold Periods</div>
          <div className="text-xs text-gray-600 mt-1">Maintain level</div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="mt-6 flex items-center justify-center space-x-8">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-green-500 rounded-lg"></div>
          <span className="text-sm font-medium text-gray-700">Charging</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-red-500 rounded-lg"></div>
          <span className="text-sm font-medium text-gray-700">Discharging</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-gray-500 rounded-lg"></div>
          <span className="text-sm font-medium text-gray-700">Holding</span>
        </div>
      </div>

      {/* Hover Description */}
      {hovered && (
        <div className="absolute bottom-6 right-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm text-white p-4 rounded-xl shadow-2xl max-w-xs animate-fadeIn z-10 border border-gray-700">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-sm mb-1">How It Works</p>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our Q-Learning agent learns optimal battery charging (green) and discharging (red) strategies. 
                By charging during solar peak and discharging during expensive peak hours, it maximizes your savings automatically.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BatteryOptimization;
