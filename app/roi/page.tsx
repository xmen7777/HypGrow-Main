import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Calculator, Shield, TrendingUp, CheckCircle } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ROI Calculator - Financial Advisor Lead Generation Returns | HypGrow LLC',
  description: 'See real ROI scenarios: 525% lifetime ROI from just 1 client. Calculate your potential returns from our guaranteed HNI lead generation system.',
  keywords: 'financial advisor ROI, lead generation ROI, advisor marketing returns, HNI client value, financial advisor investment returns',
  openGraph: {
    title: 'ROI Calculator - Financial Advisor Lead Generation Returns',
    description: 'See real ROI scenarios: 525% lifetime ROI from just 1 client. Calculate your potential returns from our guaranteed system.',
    url: 'https://main.hypgrow.com/roi',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com/roi',
  },
};

export default function ROI() {
  const comparisons = [
    {
      category: 'Traditional Agencies',
      problems: [
        'No lead guarantees',
        'Higher monthly costs ($8k-15k+)',
        'No performance accountability',
        'Generic campaigns',
        'Long-term contracts with no results'
      ]
    },
    {
      category: 'HypGrow LLC',
      benefits: [
        'Guaranteed lead delivery',
        'Performance-backed pricing',
        'Risk reversal guarantees',
        'Financial advisor specialists',
        'Results or we keep working'
      ]
    }
  ];

  const roiCalculations = [
    {
      scenario: 'Conservative Scenario',
      newClients: 1,
      avgClientValue: '$50,000',
      totalValue: '$50,000',
      investment: '$6,000',
      roi: '733%',
      description: 'Even with just 1 new HNI client from our Precision Access Plan'
    },
    {
      scenario: 'Realistic Scenario',
      newClients: 3,
      avgClientValue: '$75,000',
      totalValue: '$225,000',
      investment: '$24,500',
      roi: '818%',
      description: 'With 3 new clients over 6 months on Growth Engine Program'
    },
    {
      scenario: 'Growth Scenario',
      newClients: 8,
      avgClientValue: '$100,000',
      totalValue: '$800,000',
      investment: '$54,000',
      roi: '1,381%',
      description: 'With 8 new clients over 12 months of consistent growth'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              Why Our Pricing Works
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Understanding the ROI math behind our client acquisition system and why it's the smartest investment for your practice.
            </p>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              The ROI Math
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how quickly our system pays for itself with real client scenarios.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-center mb-6">
                <Calculator className="h-12 w-12 text-[#1A73E8] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Conservative Scenario</h3>
                <p className="text-gray-600">1 client from Precision Access Plan</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">New Clients:</span>
                  <span className="font-semibold">1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Client AUM:</span>
                  <span className="font-semibold">$500,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Revenue (1.5%):</span>
                  <span className="font-semibold text-green-600">$7,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lifetime Value (5 years):</span>
                  <span className="font-semibold text-green-600">$37,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Investment:</span>
                  <span className="font-semibold">$6,000</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">ROI (Year 1):</span>
                    <span className="text-2xl font-bold text-[#1A73E8]">125%</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-lg font-bold">ROI (Lifetime):</span>
                    <span className="text-2xl font-bold text-[#1A73E8]">525%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-center mb-6">
                <Calculator className="h-12 w-12 text-[#1A73E8] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Realistic Scenario</h3>
                <p className="text-gray-600">3 clients in 6 months</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">New Clients:</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Client AUM:</span>
                  <span className="font-semibold">$750,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Revenue (1.5%):</span>
                  <span className="font-semibold text-green-600">$33,750</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lifetime Value (7 years):</span>
                  <span className="font-semibold text-green-600">$236,250</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Investment (6 months):</span>
                  <span className="font-semibold">$24,500</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">ROI (Year 1):</span>
                    <span className="text-2xl font-bold text-[#1A73E8]">38%</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-lg font-bold">ROI (Lifetime):</span>
                    <span className="text-2xl font-bold text-[#1A73E8]">864%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-center mb-6">
                <Calculator className="h-12 w-12 text-[#1A73E8] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Growth Scenario</h3>
                <p className="text-gray-600">8 clients in 12 months</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">New Clients:</span>
                  <span className="font-semibold">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Client AUM:</span>
                  <span className="font-semibold">$1,000,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Revenue (1.5%):</span>
                  <span className="font-semibold text-green-600">$120,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lifetime Value (10 years):</span>
                  <span className="font-semibold text-green-600">$1,200,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Investment (12 months):</span>
                  <span className="font-semibold">$54,000</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">ROI (Year 1):</span>
                    <span className="text-2xl font-bold text-[#1A73E8]">122%</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-lg font-bold">ROI (Lifetime):</span>
                    <span className="text-2xl font-bold text-[#1A73E8]">2,122%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              How We Compare
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See why our performance-backed model outperforms traditional marketing agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {comparisons.map((comparison, index) => (
              <div key={index} className={`p-8 rounded-2xl ${index === 0 ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
                <h3 className={`text-2xl font-bold mb-6 ${index === 0 ? 'text-red-900' : 'text-green-900'}`}>
                  {comparison.category}
                </h3>
                <ul className="space-y-4">
                  {(comparison.problems || comparison.benefits)?.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      {index === 0 ? (
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      ) : (
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5 mr-3" />
                      )}
                      <span className={index === 0 ? 'text-red-800' : 'text-green-800'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Reversal Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Risk Reversal Guarantees
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We remove all the risk from your investment with our industry-leading guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <Shield className="h-16 w-16 text-[#1A73E8] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-4">No-Show Protection</h3>
              <p className="text-gray-600 leading-relaxed">
                If a qualified lead doesn't show up for their appointment, we replace them at no additional cost. Your calendar stays full.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <TrendingUp className="h-16 w-16 text-[#1A73E8] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-4">First 10 Guarantee™</h3>
              <p className="text-gray-600 leading-relaxed">
                We guarantee your first 10 leads meet our strict quality standards. If they don't, we keep working until they do.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <Calculator className="h-16 w-16 text-[#1A73E8] mx-auto mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-4">98-Lead Monthly Guarantee</h3>
              <p className="text-gray-600 leading-relaxed">
                Growth Engine clients receive 98+ qualified leads every month, guaranteed. We make up any shortfall at no cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Line Section */}
      <section className="bg-[#1A73E8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 leading-tight">
              The Bottom Line
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Traditional agencies charge more, deliver less, and offer no guarantees. Our performance-backed model ensures you only pay for results.
              </p>
              
              <div className="bg-white/10 rounded-2xl p-8 mb-12">
                <h3 className="text-2xl font-bold text-white mb-4">Investment Reality Check</h3>
                <p className="text-lg text-blue-100 leading-relaxed">
                  One HNI client typically brings $50,000+ in value. Our Precision Access Plan costs $6,000 and delivers 10 qualified leads. 
                  Even with a conservative 10% close rate, you're looking at a 733% ROI from just one client.
                </p>
              </div>

              <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#1A73E8] bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl">
                <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-lg font-semibold text-[#1A73E8]">
                  See If You Qualify
                </a>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}