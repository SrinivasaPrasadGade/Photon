import React from 'react';
import { Link } from 'react-router-dom';

function Welcome() {
  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Real-Time Monitoring',
      description: 'Live energy tracking with instant updates on solar generation, consumption, and battery status.',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'AI-Powered Forecasting',
      description: 'Machine learning predicts energy demand and solar generation for next 24 hours.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Smart Optimization',
      description: 'Reinforcement learning optimizes battery charge/discharge for maximum savings.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Cost Analysis',
      description: 'Track savings with daily, monthly, and annual projections showing real ROI.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      title: 'Smart Alerts',
      description: 'Get notified about anomalies, efficiency issues, and optimization opportunities.',
      gradient: 'from-red-500 to-rose-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: 'Sustainable Energy',
      description: 'Maximize renewable solar usage and minimize grid dependency.',
      gradient: 'from-cyan-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          {/* Logo and Title */}
          <div className="text-center mb-16 animate-fadeIn">
            <div className="inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 rounded-3xl flex items-center justify-center shadow-2xl hover-scale transition-bounce">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent animate-slideIn">
              PHOTON
            </h1>
            <p className="text-2xl text-gray-600 mb-4 font-light animate-fadeIn" style={{ animationDelay: '0.2s' }}>
              Energy Optimization & Renewable Integration Dashboard
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
              Intelligent energy management powered by Machine Learning and Reinforcement Learning. 
              Optimize your solar panels and battery storage to maximize savings and sustainability.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex items-center justify-center space-x-4 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
              <Link
                to="/dashboard"
                className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover-lift"
              >
                Explore Dashboard
                <svg className="inline-block w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                to="/features"
                className="px-8 py-4 bg-white text-gray-900 rounded-2xl font-semibold text-lg shadow-lg border-2 border-gray-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300 hover-lift"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto animate-fadeIn" style={{ animationDelay: '0.8s' }}>
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-lg hover-lift transition-all duration-300 border border-gray-100 hover:border-primary-200 overflow-hidden"
                style={{ animationDelay: `${0.9 + index * 0.1}s` }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`mb-6 inline-flex p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl text-white group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="text-center mt-16 animate-fadeIn" style={{ animationDelay: '1.5s' }}>
            <p className="text-gray-500 text-sm">
              Built with ⚡ Machine Learning • Powered by 🤖 AI • Designed for 🌍 Sustainability
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;

