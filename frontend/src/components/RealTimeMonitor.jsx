import React, { useState } from 'react';

function RealTimeMonitor({ data }) {
  const [hoveredCard, setHoveredCard] = useState(null);

  const batteryColor = data.battery_percentage > 70 ? 'from-green-500 to-emerald-500' :
                       data.battery_percentage > 30 ? 'from-yellow-500 to-orange-500' :
                       'from-red-500 to-rose-600';

  const cardData = [
    {
      id: 'solar',
      title: 'Solar Generation',
      value: data.solar_generation.toFixed(1),
      unit: 'kWh',
      icon: (
        <svg className="w-7 h-7 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      gradient: 'from-yellow-400 to-yellow-600',
      description: 'Current solar panel energy generation. Higher values mean more renewable energy available.',
      trend: '+12%',
      borderColor: 'border-yellow-400'
    },
    {
      id: 'demand',
      title: 'Energy Demand',
      value: data.energy_demand.toFixed(1),
      unit: 'kWh',
      icon: (
        <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      gradient: 'from-blue-500 to-blue-600',
      description: 'Total energy consumption across the building. Managed through smart scheduling.',
      trend: '-5%',
      borderColor: 'border-blue-400'
    },
    {
      id: 'net',
      title: 'Net Energy',
      value: data.net_energy.toFixed(1),
      unit: 'kWh',
      icon: (
        <svg className={`w-7 h-7 ${data.net_energy >= 0 ? 'text-green-500' : 'text-red-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      gradient: data.net_energy >= 0 ? 'from-green-500 to-emerald-600' : 'from-red-500 to-rose-600',
      description: data.net_energy >= 0 
        ? 'Excess energy generation. Surplus can be stored in batteries.'
        : 'Energy deficit. Drawing from grid or batteries to meet demand.',
      trend: data.net_energy >= 0 ? '+8%' : '-8%',
      borderColor: data.net_energy >= 0 ? 'border-green-400' : 'border-red-400'
    },
    {
      id: 'battery',
      title: 'Battery Level',
      value: data.battery_percentage.toFixed(0),
      unit: '%',
      icon: (
        <svg className="w-7 h-7 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      gradient: batteryColor,
      description: 'Current battery storage level. Optimized charging/discharging maximizes efficiency.',
      trend: '+2%',
      borderColor: 'border-purple-400',
      subtitle: `${data.battery_level.toFixed(1)} / 20 kWh`
    }
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Real-Time Energy Status</h2>
        <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-full border border-green-200">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-slow"></div>
          <span className="text-sm font-medium text-green-700">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardData.map((card, index) => (
          <div
            key={card.id}
            className="group relative"
            onMouseEnter={() => setHoveredCard(card.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className={`bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover-lift cursor-pointer border-2 ${
              hoveredCard === card.id ? 'border-' + card.borderColor : 'border-transparent'
            }`}>
              {/* Gradient accent bar */}
              <div className={`h-1.5 bg-gradient-to-r ${card.gradient}`}></div>
              
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 text-sm font-medium uppercase tracking-wide">{card.title}</span>
                  {card.icon}
                </div>

                {/* Value */}
                <div className="mb-2">
                  <p className="text-4xl font-bold text-gray-900 tabular-nums">
                    {card.value}
                    <span className="text-xl text-gray-500 ml-1">{card.unit}</span>
                  </p>
                  {card.subtitle && (
                    <p className="text-sm text-gray-500 mt-1">{card.subtitle}</p>
                  )}
                </div>

                {/* Trend */}
                <div className="flex items-center space-x-1">
                  <span className={`text-sm font-medium ${data.net_energy >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {card.trend}
                  </span>
                  <span className="text-xs text-gray-500">vs last hour</span>
                </div>
              </div>

              {/* Hover description */}
              {hoveredCard === card.id && (
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gray-900 bg-opacity-95 backdrop-blur-sm text-white text-sm animate-fadeIn">
                  <p>{card.description}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RealTimeMonitor;
