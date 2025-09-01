import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Check, ArrowRight, Shield, Target, TrendingUp } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Plans & Pricing - Financial Advisor Lead Generation | HypGrow LLC',
  description: 'Choose from Precision Access Plan ($6,000 for 10 HNI leads) or Growth Engine Program ($4,500/month for 98+ leads). Guaranteed results with no-show protection.',
  keywords: 'financial advisor lead pricing, HNI lead costs, financial advisor marketing plans, lead generation pricing, advisor marketing packages',
  openGraph: {
    title: 'Plans & Pricing - Financial Advisor Lead Generation',
    description: 'Choose from Precision Access Plan ($6,000 for 10 HNI leads) or Growth Engine Program ($4,500/month for 98+ leads).',
    url: 'https://main.hypgrow.com/plans',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com/plans',
  },
};

export default function Plans() {
  const plans = [
    {
      name: 'Precision Access Plan',
      price: '$X,XXX',
      period: 'upfront',
      subtitle: '10 pre-vetted HNI leads @ $XXX each',
      description: 'Perfect for advisors who want to test with a small, low-risk batch before scaling.',
      leads: '10 HNI leads',
      leadCost: '$XXX per lead',
      features: [
        '10 pre-vetted HNI leads with $500k+ investable assets',
        'Direct booking into your calendar',
        'Real-time notifications + CRM integration',
        'Weekly status updates & dedicated support'
      ],
      guarantees: [
        'No-Show Protection — if a lead doesn\'t show, you don\'t pay',
        'First 10 Guarantee™ — if you don\'t close at least 1 client from your first 10 leads, we replace the batch for free'
      ],
      bestFor: 'Advisors who want to test with a small, low-risk batch before scaling',
      ctaText: 'Start With Precision Access',
      popular: false,
    },
    {
      name: 'Growth Engine Program',
      price: '$X,XXX',
      period: '/month + ad spend',
      subtitle: '100+ qualified HNI leads per month (Lead cost between $100-$250 per lead)',
      description: 'For advisors/agencies ready to scale client acquisition with enterprise-level predictability.',
      leads: '100+ leads/month',
      leadCost: '$100-$250 per lead',
      features: [
        'Done-for-you Google Ads management & optimization',
        'Funnel + CRM build with automations',
        'Weekly performance reviews',
        'Territory exclusivity (only one advisor per region)'
      ],
      guarantees: [
        'If we don\'t deliver 100 qualified leads in 31 days, we work free until quota is met',
        'Extra leads above 100 are free of charge'
      ],
      bestFor: 'Advisors/agencies ready to scale client acquisition with enterprise-level predictability',
      ctaText: 'Scale With Growth Engine',
      popular: true,
    },
  ];

  const roiPoints = [
    'Other agencies charge more with no guarantees.',
    'Our model includes risk reversal (you don\'t pay for no-shows, and we work free until targets are met).',
    'Your ROI is baked in — predictable pipeline > unpredictable referrals.'
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              Choose the Growth Plan<br />
              That Fits Your Practice
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Whether you want to start small or scale fast, we have a plan that delivers predictable HNI client acquisition.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  plan.popular ? 'ring-4 ring-[#1A73E8] relative' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#1A73E8] text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{plan.subtitle}</p>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {plan.description}
                  </p>
                  
                  <div className="mb-8">
                    <div className="bg-[#1A73E8]/10 rounded-lg p-4 text-center mb-2">
                      <span className="text-2xl font-bold text-[#1A73E8]">{plan.leads}</span>
                    </div>
                    <p className="text-center text-sm text-gray-600">{plan.leadCost}</p>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-4">What's Included:</h4>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <Check className="h-5 w-5 text-[#1A73E8] flex-shrink-0 mt-0.5 mr-3" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-lg font-bold text-gray-900 mb-4">Guarantees:</h4>
                    <ul className="space-y-3 mb-6">
                      {plan.guarantees.map((guarantee, guaranteeIndex) => (
                        <li key={guaranteeIndex} className="flex items-start">
                          <Shield className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5 mr-3" />
                          <span className="text-gray-700">{guarantee}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <h5 className="font-semibold text-gray-900 mb-2">Best for:</h5>
                      <p className="text-gray-700 text-sm">{plan.bestFor}</p>
                    </div>
                  </div>

                  <button
                    className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center ${
                      plan.popular
                        ? 'bg-[#1A73E8] text-white hover:bg-[#1557B0] shadow-lg hover:shadow-xl'
                        : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {plan.ctaText}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Why Advisors Say It's a No-Brainer
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Just one HNI client with $500K+ in assets under management can generate $5,000–$7,500 in annual fees (1–1.5% typical). 
              That single client more than covers multiple months of service — and most advisors retain clients for years.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {roiPoints.map((point, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-2xl">
                  <div className="w-12 h-12 bg-[#1A73E8]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-6 w-6 text-[#1A73E8]" />
                  </div>
                  <p className="text-gray-700 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1A73E8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 leading-tight">
              Ready to Get Started?
            </h2>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 leading-relaxed">
              Choose your plan and start filling your calendar with qualified HNI prospects.
            </p>

            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#1A73E8] bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl">
              <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-lg font-semibold text-[#1A73E8]">
                Book Your Strategy Call
              </a>
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}