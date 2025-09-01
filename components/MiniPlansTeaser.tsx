import { ArrowRight, Check } from 'lucide-react';

export default function MiniPlansTeaser() {
  const plans = [
    {
      name: 'Precision Access Plan',
      price: '$X,XXX',
      period: 'upfront',
      leads: '10 HNI leads',
      features: ['Perfect for testing our system', 'No-Show Protection', 'First 10 Guarantee™'],
      guarantees: [
        'No-Show Protection — if a lead doesn\'t show, you don\'t pay',
        'First 10 Guarantee™ — if you don\'t close at least 1 client from your first 10 leads, we replace the batch for free'
      ],
      popular: false,
    },
    {
      name: 'Growth Engine Program',
      price: '$X,XXX',
      period: '/month + ad spend',
      leads: '100+ leads/month',
      features: ['Consistent lead flow', 'Dedicated account manager', '98-Lead Monthly Guarantee'],
      guarantees: [
        'If we don\'t deliver 98 qualified leads in 31 days, we work free until quota is met',
        'Extra leads above 98 are free of charge',
        'No-Show Protection included'
      ],
      popular: true,
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
            Two Ways to Start
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your growth goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular ? 'ring-2 ring-[#1A73E8] relative' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#1A73E8] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
                
                <div className="mb-6">
                  <div className="bg-[#1A73E8]/10 rounded-lg p-3 text-center">
                    <span className="text-lg font-bold text-[#1A73E8]">{plan.leads}</span>
                  </div>
                  <p className="text-center text-sm text-gray-600 mt-2">
                    {plan.name === 'Precision Access Plan' ? '$XXX per lead' : '$100-$250 per lead'}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-[#1A73E8] flex-shrink-0 mt-0.5 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-8">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Guarantees:</h4>
                  <ul className="space-y-3">
                    {plan.guarantees.map((guarantee, guaranteeIndex) => (
                      <li key={guaranteeIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm">{guarantee}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="/contact"
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center ${
                    plan.popular
                      ? 'bg-[#1A73E8] text-white hover:bg-[#1557B0] shadow-lg hover:shadow-xl'
                      : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'
                  }`}
                >
                  Request Pricing
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}