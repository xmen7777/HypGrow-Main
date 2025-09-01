import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Search, Calendar, Handshake, Target, Users, BarChart3, Award, TrendingUp } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How It Works - HypGrow LLC Client Acquisition System for Financial Advisors',
  description: 'Learn our proven 3-step process: We run targeted ads, you get pre-qualified appointments, you close HNI clients. Simple, predictable, guaranteed results.',
  keywords: 'how financial advisor leads work, client acquisition process, Google Ads for advisors, lead generation system, financial advisor marketing process',
  openGraph: {
    title: 'How It Works - HypGrow LLC Client Acquisition System',
    description: 'Learn our proven 3-step process: We run targeted ads, you get pre-qualified appointments, you close HNI clients.',
    url: 'https://main.hypgrow.com/how-it-works',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com/how-it-works',
  },
};

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'We Run Ads',
      description: 'Our team creates and manages targeted Google Ads campaigns to capture high-intent searches from qualified prospects.',
      details: [
        'Keyword research targeting HNI prospects',
        'Ad copy optimization for financial services',
        'Landing page creation and A/B testing',
        'Continuous campaign optimization'
      ]
    },
    {
      icon: Calendar,
      number: '02',
      title: 'You Get Appointments',
      description: 'Pre-qualified leads are automatically scheduled into your calendar through our streamlined booking system.',
      details: [
        'Lead qualification and scoring',
        'Automated appointment scheduling',
        'Calendar integration with your CRM',
        'No-show protection and reminders'
      ]
    },
    {
      icon: Handshake,
      number: '03',
      title: 'You Close HNI Clients',
      description: 'Focus on what you do best - building relationships and closing high-value clients while we handle the rest.',
      details: [
        'Pre-qualified prospects ready to invest',
        'Detailed lead profiles and notes',
        'Follow-up automation for missed opportunities',
        'Performance tracking and reporting'
      ]
    },
  ];

  const features = [
    {
      icon: Target,
      title: 'Done-for-You Ads',
      description: 'We create, manage, and optimize your Google Ads campaigns to reach high-net-worth individuals actively searching for financial advice.',
    },
    {
      icon: Users,
      title: 'Pre-Vetted HNI Leads',
      description: 'Every lead is qualified before reaching you. We verify income, assets, and investment readiness to ensure quality over quantity.',
    },
    {
      icon: BarChart3,
      title: 'Pipeline Dashboard',
      description: 'Track your leads, appointments, and conversions in real-time with our comprehensive dashboard and CRM integration.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              How It Works
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Our simple 3-step process transforms your practice into a client acquisition machine.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                {/* Connection line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-8"></div>
                )}
                
                <div className="relative z-10 flex items-center justify-center w-32 h-32 bg-[#1A73E8] rounded-full mx-auto mb-8 shadow-lg">
                  <step.icon className="h-12 w-12 text-white" />
                  <span className="absolute -top-4 -right-4 bg-white text-[#1A73E8] text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                    {step.number}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {step.description}
                </p>
                
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <ul className="space-y-3 text-left">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-[#1A73E8] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Everything You Need to Scale
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our proven system handles the entire client acquisition process while you focus on what you do best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-[#1A73E8]/10 rounded-xl mb-6 mx-auto">
                  <feature.icon className="h-8 w-8 text-[#1A73E8]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Timeline/Process Flow */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Simple. Predictable. Proven.
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Follow the visual flow of how we transform your practice.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-8">
              {/* Step 1 */}
              <div className="flex-1 text-center">
                <div className="w-24 h-24 bg-[#1A73E8] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Search className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">We Run Ads</h3>
                <p className="text-gray-600">Targeted campaigns reach HNI prospects</p>
              </div>

              {/* Arrow 1 */}
              <div className="hidden lg:block">
                <div className="w-16 h-0.5 bg-gray-300 relative">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-300 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex-1 text-center">
                <div className="w-24 h-24 bg-[#1A73E8] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Calendar className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">You Get Appointments</h3>
                <p className="text-gray-600">Pre-qualified leads book directly</p>
              </div>

              {/* Arrow 2 */}
              <div className="hidden lg:block">
                <div className="w-16 h-0.5 bg-gray-300 relative">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-300 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex-1 text-center">
                <div className="w-24 h-24 bg-[#1A73E8] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Handshake className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">You Close HNI Clients</h3>
                <p className="text-gray-600">Focus on relationships, not prospecting</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Guaranteed to Deliver Results
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We remove all risk with our industry-leading guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#1A73E8]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-[#1A73E8]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">No-Show Protection</h3>
              <p className="text-gray-600 leading-relaxed">
                If a lead doesn't show, you don't pay. We replace no-shows at no additional cost.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#1A73E8]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-[#1A73E8]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">First 10 Guarantee™</h3>
              <p className="text-gray-600 leading-relaxed">
                If you don't close 1 client from your first 10 leads, we replace the batch for free.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-[#1A73E8]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-8 w-8 text-[#1A73E8]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">98+ Leads/Month</h3>
              <p className="text-gray-600 leading-relaxed">
                If we don't deliver 98 qualified leads, we work for free until we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advisor Trust Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Financial Advisors Nationwide
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join hundreds of advisors who are scaling their practices with our proven system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Michael Rodriguez"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">Michael Rodriguez</h4>
                  <p className="text-sm text-gray-600">Senior Financial Advisor</p>
                  <p className="text-sm text-gray-500">WealthPath Advisors</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "HypGrow transformed my practice. In just 3 months, I went from struggling to find clients to having a waitlist of qualified HNI prospects."
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Sarah Thompson"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah Thompson</h4>
                  <p className="text-sm text-gray-600">Independent Financial Planner</p>
                  <p className="text-sm text-gray-500">Thompson Financial Group</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "The quality of leads is exceptional. Every appointment they book is with someone who actually needs our services and has the assets to work with us."
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="David Chen"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">David Chen</h4>
                  <p className="text-sm text-gray-600">Wealth Management Advisor</p>
                  <p className="text-sm text-gray-500">Chen & Associates</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "I was skeptical at first, but HypGrow delivered exactly what they promised. My AUM has grown by 40% since partnering with them."
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500 italic">
              We operate within industry compliance standards and work with your compliance team to ensure all marketing materials meet regulatory requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call-to-Action */}
      <section className="bg-[#1A73E8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 leading-tight">
              Stop Waiting on Referrals.<br />
              Start Scaling Predictably.
            </h2>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 leading-relaxed">
              Join the financial advisors who have transformed their practices with our proven client acquisition system.
            </p>

            <a 
              href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#1A73E8] bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              Book a Strategy Call
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}