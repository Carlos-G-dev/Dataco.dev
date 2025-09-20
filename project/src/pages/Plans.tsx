import React from 'react';
import { CreditCard, Check, Star, Zap } from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      name: 'Basic',
      price: 'Free',
      period: '',
      description: 'Perfect for getting started with basic searches',
      features: [
        'Up to 5 searches per month',
        'Basic search results',
        'Email support',
        'Search history (30 days)'
      ],
      limitations: [
        'No advanced search filters',
        'No image search',
        'No monitoring features'
      ],
      current: true,
      cta: 'Current Plan'
    },
    {
      name: 'Pro',
      price: '$19.99',
      period: '/month',
      description: 'Advanced features for serious researchers',
      features: [
        'Unlimited searches',
        'Advanced search filters',
        'Reverse image search',
        'Auto-scans & monitoring',
        'Dark web monitoring',
        'MopUp data cleanup',
        'Priority support',
        'Search history (1 year)',
        'Export results'
      ],
      limitations: [],
      popular: true,
      cta: 'Upgrade to Pro'
    },
    {
      name: 'Business',
      price: '$49.99',
      period: '/month',
      description: 'Enterprise-grade tools for teams and businesses',
      features: [
        'Everything in Pro',
        'Custom triggers & automation',
        'Team collaboration',
        'API access',
        'White-label reports',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced analytics',
        'Unlimited data retention'
      ],
      limitations: [],
      cta: 'Upgrade to Business'
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <CreditCard size={32} className="text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Upgrade Plans</h1>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Choose the perfect plan for your needs. Upgrade or downgrade at any time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {plans.map((plan, index) => (
          <div
            key={plan.name}
            className={`
              relative bg-gray-800/50 border rounded-2xl p-8 transition-all duration-300
              ${plan.popular 
                ? 'border-blue-500 scale-105 shadow-2xl shadow-blue-500/20' 
                : 'border-gray-700 hover:border-gray-600'
              }
              ${plan.current ? 'border-green-500' : ''}
            `}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                  <Star size={16} />
                  Most Popular
                </div>
              </div>
            )}

            {plan.current && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                  <Check size={16} />
                  Current Plan
                </div>
              </div>
            )}

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <p className="text-gray-400">{plan.description}</p>
            </div>

            <div className="space-y-4 mb-8">
              <h4 className="text-white font-semibold">Features included:</h4>
              <ul className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.limitations.length > 0 && (
                <>
                  <h4 className="text-gray-400 font-semibold mt-6">Limitations:</h4>
                  <ul className="space-y-2">
                    {plan.limitations.map((limitation, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-gray-500 mt-0.5">•</span>
                        <span className="text-gray-500 text-sm">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <button
              className={`
                w-full py-3 rounded-lg font-medium transition-all
                ${plan.current
                  ? 'bg-green-600 text-white cursor-default'
                  : plan.popular
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-white'
                }
              `}
              disabled={plan.current}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-2">Can I change plans anytime?</h3>
            <p className="text-gray-400 text-sm">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Is there a free trial?</h3>
            <p className="text-gray-400 text-sm">The Basic plan is free forever. Pro and Business plans offer a 7-day free trial.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">What payment methods do you accept?</h3>
            <p className="text-gray-400 text-sm">We accept all major credit cards, PayPal, and bank transfers for Business plans.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Can I cancel anytime?</h3>
            <p className="text-gray-400 text-sm">Yes, you can cancel your subscription at any time. No long-term contracts or cancellation fees.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;