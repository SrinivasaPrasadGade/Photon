import React, { useState } from 'react';

function Alerts({ alertsData }) {
  const [hoveredAlert, setHoveredAlert] = useState(null);

  const getAlertIcon = (category) => {
    switch (category) {
      case 'high_demand':
        return (
          <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      case 'low_generation':
        return (
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'battery_efficiency':
        return (
          <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'from-red-500 to-red-600 border-red-400';
      case 'medium':
        return 'from-orange-500 to-orange-600 border-orange-400';
      case 'low':
        return 'from-yellow-500 to-yellow-600 border-yellow-400';
      default:
        return 'from-gray-500 to-gray-600 border-gray-400';
    }
  };

  if (!alertsData || alertsData.alerts_count === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 via-orange-500 to-red-600 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white border-opacity-30">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Energy Alerts & Notifications
                </h2>
                <p className="text-red-100 text-sm font-medium">
                  {alertsData.alerts_count} {alertsData.alerts_count === 1 ? 'alert' : 'alerts'} detected
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full border border-white border-opacity-30">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse-slow"></div>
              <span className="text-sm font-semibold text-white">Live</span>
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className="p-6 space-y-4">
          {alertsData.alerts.map((alert, index) => (
            <div
              key={index}
              className={`relative group bg-gradient-to-r ${getSeverityColor(alert.severity)} rounded-xl p-5 shadow-md hover-lift transition-smooth cursor-pointer border-2 border-opacity-50`}
              onMouseEnter={() => setHoveredAlert(index)}
              onMouseLeave={() => setHoveredAlert(null)}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getAlertIcon(alert.category)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="px-3 py-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-xs font-bold text-white uppercase tracking-wide">
                      {alert.severity}
                    </span>
                    <span className="px-3 py-1 bg-white bg-opacity-10 backdrop-blur-sm rounded-full text-xs font-medium text-white uppercase tracking-wide">
                      {alert.category.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-white font-semibold mb-2">{alert.message}</p>
                  <p className="text-white text-xs opacity-90">
                    {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Expanded description on hover */}
              {hoveredAlert === index && (
                <div className="mt-4 pt-4 border-t border-white border-opacity-30 animate-fadeIn">
                  <p className="text-white text-sm leading-relaxed">
                    {alert.type === 'warning' && alert.category === 'high_demand' && 'Our optimization system is monitoring peak demand periods. Battery discharge will help reduce grid dependency.'}
                    {alert.type === 'info' && alert.category === 'low_generation' && 'Solar generation is lower than usual. The system will optimize battery usage to compensate.'}
                    {alert.category === 'battery_efficiency' && 'Battery utilization can be improved. Review current charging schedules during off-peak hours.'}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Alerts;
