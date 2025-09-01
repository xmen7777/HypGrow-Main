import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Users, Target, Award, TrendingUp } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About HypGrow LLC - Financial Advisor Lead Generation Experts',
  description: 'Founded by Emmanuel Abishai, former banker and Google Ads expert. We serve 500+ financial advisors nationwide with guaranteed HNI lead generation.',
  keywords: 'about HypGrow, Emmanuel Abishai, financial advisor marketing company, lead generation experts, financial services marketing',
  openGraph: {
    title: 'About HypGrow LLC - Financial Advisor Lead Generation Experts',
    description: 'Founded by Emmanuel Abishai, former banker and Google Ads expert. We serve 500+ financial advisors nationwide.',
    url: 'https://main.hypgrow.com/about',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com/about',
  },
};

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Performance-Driven',
      description: 'We win only when you win. Every plan is backed by guarantees.'
    },
    {
      icon: Users,
      title: 'Industry Specialists',
      description: 'We serve financial advisors exclusively. No distractions, no generic playbooks.'
    },
    {
      icon: Award,
      title: 'Quality Over Quantity',
      description: 'Every lead is pre-vetted for assets, intent, and readiness.'
    },
    {
      icon: TrendingUp,
      title: 'AI + Scale',
      description: 'We leverage AI automation to make your growth scalable and future-proof.'
    }
  ];

  const team = [
    {
      name: 'Marcus Johnson',
      title: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Former financial advisor turned marketing expert. Built and sold two successful advisory practices before founding HypGrow.'
    },
    {
      name: 'Sarah Chen',
      title: 'Head of Client Success',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: '15+ years in financial services marketing. Specializes in HNI lead generation and conversion optimization.'
    },
    {
      name: 'David Rodriguez',
      title: 'Director of Operations',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      bio: 'Google Ads certified expert with 10+ years managing campaigns for financial advisors. Drives our lead generation engine.'
    }
  ];

  const milestones = [
    { year: '2019', event: 'HypGrow LLC founded by former banker Emmanuel Abishai' },
    { year: '2020', event: 'Developed proprietary HNI lead qualification system' },
    { year: '2021', event: 'Launched First 10 Guarantee™ and No-Show Protection' },
    { year: '2022', event: 'Reached 100+ financial advisor clients' },
    { year: '2023', event: 'Generated $1B+ in AUM for client advisors' },
    { year: '2024', event: 'Expanded to serve 500+ advisors nationwide' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              About HypGrow LLC
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              We're the leading client acquisition partner for financial advisors, built by financial professionals and marketers who understand your challenges firsthand.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-8">
                Our Mission
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                To transform how financial advisors acquire clients by delivering a performance-backed, 
                done-for-you system that produces a predictable flow of high-net-worth (HNI) leads.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe advisors should focus on relationships and wealth management, while we handle 
                the complex world of ads, funnels, and AI-powered client acquisition.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why We Started HypGrow</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our founder, Emmanuel Abishai, is a former banker turned Google Ads expert. After years in the 
                financial industry, he saw the same pattern everywhere: talented advisors struggling to find 
                consistent, qualified prospects.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Emmanuel combined his deep finance background, cutting-edge digital marketing expertise, and 
                AI-driven strategies to create HypGrow — a client acquisition system designed for advisors, 
                by someone who knows their world inside out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do for our financial advisor partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="flex items-center justify-center w-16 h-16 bg-[#1A73E8]/10 rounded-xl mb-6 mx-auto">
                  <value.icon className="h-8 w-8 text-[#1A73E8]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Meet Our Founder
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The visionary behind HypGrow's client acquisition system.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <img
                src="https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                alt="Emmanuel Abishai"
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Emmanuel Abishai
              </h3>
              <p className="text-[#1A73E8] font-semibold mb-6">
                Founder & CEO
              </p>
              <div className="text-left max-w-2xl mx-auto space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  • Former banker who understands client trust and AUM growth.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • Google Ads expert & hyper-marketing strategist.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • Super AI enthusiast building the next generation of client acquisition systems.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • On a mission to help financial advisors scale faster, smarter, and with less risk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The experts who make your success possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                alt="Sarah Chen"
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                Sarah Chen
              </h3>
              <p className="text-[#1A73E8] font-semibold mb-4 text-center">
                Head of Client Success
              </p>
              <div className="space-y-3 mb-6">
                <p className="text-gray-600 leading-relaxed">
                  • 15+ years in financial services marketing.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • Known by clients as the reason their onboarding feels effortless and their calendars stay full.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • Ensures every advisor sees ROI quickly by personally overseeing lead flow and conversion quality.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-700 italic">
                  "Sarah made the transition seamless. Within weeks, I had qualified appointments filling my schedule." – Advisor Partner
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                alt="David Rodriguez"
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                David Rodriguez
              </h3>
              <p className="text-[#1A73E8] font-semibold mb-4 text-center">
                Director of Operations
              </p>
              <div className="space-y-3 mb-6">
                <p className="text-gray-600 leading-relaxed">
                  • Google Ads certified strategist with 10+ years of experience.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • The architect behind the systems that keep campaigns running flawlessly.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  • Advisors often credit him as the one who keeps their pipeline steady and scalable.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-700 italic">
                  "David's systems turned my practice into a growth engine. I've never seen campaigns run this smoothly." – Advisor Partner
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Clients Say Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Detailed testimonials from financial advisors who have transformed their practices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 relative border border-gray-200">
              <div className="flex mb-4">
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed italic text-lg">
                "HypGrow transformed my practice. In just 3 months, I went from struggling to find clients to having a waitlist of qualified HNI prospects. Their system works."
              </p>
              
              <div className="bg-[#1A73E8]/10 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-[#1A73E8] mb-2">Key Result:</h4>
                <p className="text-gray-800 font-medium">Added $2.3M in AUM in 90 days</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-red-50 p-3 rounded-lg">
                  <h5 className="font-semibold text-red-800 mb-1">Before:</h5>
                  <p className="text-red-700">2-3 leads per month</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <h5 className="font-semibold text-green-800 mb-1">After:</h5>
                  <p className="text-green-700">25+ qualified appointments monthly</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="Michael Rodriguez"
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">Michael Rodriguez</h4>
                  <p className="text-sm text-gray-600">
                    Senior Financial Advisor
                  </p>
                  <p className="text-sm text-gray-500">
                    WealthPath Advisors • Austin, TX
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 relative border border-gray-200">
              <div className="flex mb-4">
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed italic text-lg">
                "I was skeptical at first, but HypGrow delivered exactly what they promised. My AUM has grown by 40% since partnering with them."
              </p>
              
              <div className="bg-[#1A73E8]/10 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-[#1A73E8] mb-2">Key Result:</h4>
                <p className="text-gray-800 font-medium">$7.2M in new AUM</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-red-50 p-3 rounded-lg">
                  <h5 className="font-semibold text-red-800 mb-1">Before:</h5>
                  <p className="text-red-700">$7.5M AUM</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <h5 className="font-semibold text-green-800 mb-1">After:</h5>
                  <p className="text-green-700">$14.7M AUM</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <img
                  src="https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                  alt="David Chen"
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">David Chen</h4>
                  <p className="text-sm text-gray-600">
                    Wealth Management Advisor
                  </p>
                  <p className="text-sm text-gray-500">
                    Chen & Associates • San Francisco, CA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1A73E8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 leading-tight">
              Ready to Partner With Us?
            </h2>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 leading-relaxed">
              Join hundreds of financial advisors who trust HypGrow to grow their practices.
            </p>

            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#1A73E8] bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl">
              <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-lg font-semibold text-[#1A73E8]">
                Schedule a Call
              </a>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}