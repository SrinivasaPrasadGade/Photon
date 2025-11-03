import React, { useState } from 'react';

function CostAnalysis({ data }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  const savingsPercentage = data.savings_percentage;
  
  const getSavingsColor = () => {
    if (savingsPercentage > 20) return 'text-green-600';
    if (savingsPercentage > 10) return 'text-primary-600';
    return 'text-warning-600';
  };

  const savingsData = [
    {
      id: 'daily',
      label: 'Daily Savings',
      value: data.savings.toFixed(2),
      percent: savingsPercentage.toFixed(1),
      subtitle: '% reduction from baseline',
      icon: (
        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      gradient: 'from-green-500 to-emerald-600',
      description: 'Your savings per day by using smart battery optimization during peak hours. Real cost reduction you see on your electricity bill.',
      color: 'green'
    },
    {
      id: 'monthly',
      label: 'Monthly Savings',
      value: data.monthly_savings.toFixed(2),
      subtitle: 'Projected 30-day savings',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-blue-600',
      description: 'Estimated monthly savings based on current optimization performance. Helps you plan your energy budget effectively.',
      color: 'blue'
    },
    {
      id: 'annual',
      label: 'Annual Savings',
      value: data.annual_savings.toFixed(2),
      subtitle: 'Projected yearly savings',
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      gradient: 'from-purple-500 to-purple-600',
      description: 'Projected annual savings showing the long-term financial impact. Significant returns on your smart energy system investment.',
      color: 'purple'
    }
  ];

  return (
    <div className="w-full">
      {/* Header with Info */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Cost Analysis & Savings</h2>
          <p className="text-gray-600 mt-1">Real-time financial impact of smart battery optimization</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-primary-50 rounded-full border border-primary-200">
          <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium text-primary-700">Live</span>
        </div>
      </div>

      {/* Savings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {savingsData.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover-lift cursor-pointer border-2 border-transparent hover:border-gray-200"
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Gradient accent bar */}
            <div className={`h-1.5 bg-gradient-to-r ${item.gradient}`}></div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 text-sm font-medium uppercase tracking-wide">{item.label}</span>
                {item.icon}
              </div>
              <p className={`text-4xl font-bold text-${item.color}-600 tabular-nums mb-2`}>
                ₹{item.value}
              </p>
              {item.percent && (
                <p className="text-sm text-gray-500">
                  {item.percent}% {item.subtitle}
                </p>
              )}
              {!item.percent && (
                <p className="text-sm text-gray-500">{item.subtitle}</p>
              )}
            </div>

            {/* Hover description */}
            {hoveredCard === item.id && (
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gray-900 bg-opacity-95 backdrop-blur-sm text-white text-sm animate-fadeIn z-10">
                <p>{item.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cost Comparison */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Cost Comparison</h3>
              <p className="text-primary-100 text-sm">Baseline vs Optimized Performance</p>
            </div>
            <svg className="w-12 h-12 text-white opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Baseline */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 font-medium">Without Optimization</span>
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 tabular-nums">
                ₹{data.baseline_cost.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 mt-2">Grid import during peak hours</p>
            </div>

            {/* Optimized */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 shadow-lg border-2 border-green-200">
              <div className="flex items-center justify-between mb-4">
                <span className="text-green-700 font-medium">With PHOTON</span>
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-green-700 tabular-nums">
                ₹{data.optimized_cost.toFixed(2)}
              </p>
              <p className="text-xs text-green-600 mt-2">Smart battery scheduling enabled</p>
            </div>
          </div>

          {/* ROI Banner */}
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-white font-bold text-lg mb-1">Excellent ROI Performance</p>
                <p className="text-white text-sm opacity-90">
                  Battery optimization is delivering <span className="font-bold">{savingsPercentage.toFixed(1)}%</span> cost reduction. 
                  Your smart scheduling strategy is maximizing savings by intelligently managing energy during peak pricing periods.
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">
                  {savingsPercentage.toFixed(1)}%
                </p>
                <p className="text-xs text-primary-200">Savings Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CostAnalysis;
