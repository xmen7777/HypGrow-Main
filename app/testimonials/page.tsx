import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Star, Quote } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Success Stories - Financial Advisor Testimonials | HypGrow LLC',
  description: 'Read success stories from financial advisors who transformed their practices. Real results: $2.3M AUM in 90 days, 40% AUM growth, 98% show rates.',
  keywords: 'financial advisor testimonials, HNI lead generation reviews, advisor success stories, client acquisition results, financial advisor case studies',
  openGraph: {
    title: 'Client Success Stories - Financial Advisor Testimonials',
    description: 'Read success stories from financial advisors who transformed their practices. Real results: $2.3M AUM in 90 days, 40% AUM growth.',
    url: 'https://main.hypgrow.com/testimonials',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com/testimonials',
  },
};

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Michael Rodriguez',
      title: 'Senior Financial Advisor',
      company: 'WealthPath Advisors',
      location: 'Austin, TX',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'HypGrow transformed my practice. In just 3 months, I went from struggling to find clients to having a waitlist of qualified HNI prospects. Their system works.',
      results: 'Added $2.3M in AUM in 90 days',
      beforeAfter: {
        before: '2-3 leads per month',
        after: '25+ qualified appointments monthly'
      }
    },
    {
      name: 'Sarah Thompson',
      title: 'Independent Financial Planner',
      company: 'Thompson Financial Group',
      location: 'Denver, CO',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'The quality of leads is exceptional. Every appointment they book is with someone who actually needs our services and has the assets to work with us.',
      results: '40% increase in close rate',
      beforeAfter: {
        before: 'Chasing referrals',
        after: 'Prospects calling me'
      }
    },
    {
      name: 'David Chen',
      title: 'Wealth Management Advisor',
      company: 'Chen & Associates',
      location: 'San Francisco, CA',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'I was skeptical at first, but HypGrow delivered exactly what they promised. My AUM has grown by 40% since partnering with them.',
      results: '$7.2M in new AUM',
      beforeAfter: {
        before: '$7.5M AUM',
        after: '$14.7M AUM'
      }
    },
    {
      name: 'Jennifer Walsh',
      title: 'Financial Advisor',
      company: 'Walsh Wealth Management',
      location: 'Chicago, IL',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'The No-Show Protection guarantee sold me. When leads don\'t show up, they immediately replace them. No other agency offers this level of accountability.',
      results: '98% appointment show rate',
      beforeAfter: {
        before: '25% show rate',
        after: '98% show rate'
      }
    },
    {
      name: 'Robert Martinez',
      title: 'Senior Partner',
      company: 'Martinez Financial Partners',
      location: 'Miami, FL',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'We tried three different marketing agencies before HypGrow. None delivered consistent results. HypGrow has been delivering 98+ leads monthly for 8 months straight.',
      results: 'Consistent 98+ leads/month',
      beforeAfter: {
        before: 'Inconsistent lead flow',
        after: 'Predictable growth'
      }
    },
    {
      name: 'Lisa Park',
      title: 'Financial Planner',
      company: 'Park Advisory Services',
      location: 'Seattle, WA',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'The ROI is incredible. I invested $6,000 in their Precision Access Plan and closed 2 clients worth $30,000 in fees. Best investment I\'ve ever made.',
      results: '400% ROI in first quarter',
      beforeAfter: {
        before: '$6,000 investment',
        after: '$30,000 in new fees'
      }
    }
  ];

  const stats = [
    { number: '500+', label: 'Financial Advisors Served' },
    { number: '98%', label: 'Average Lead Quality Score' },
    { number: '$2.1B+', label: 'AUM Generated for Clients' },
    { number: '4.9/5', label: 'Average Client Rating' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              Client Success Stories
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              See how financial advisors are transforming their practices with our proven client acquisition system.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-[#1A73E8] mb-4">
                5000+
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Appointments Booked
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We've consistently delivered high-quality, pre-vetted HNI leads to financial advisors across the country.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-[#1A73E8] mb-4">
                98%
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Average Lead Quality Score
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our system ensures that every lead meets strict financial criteria before hitting your calendar.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all duration-300">
              <div className="text-4xl lg:text-5xl font-bold text-[#1A73E8] mb-4">
                4.9/5
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Average Client Rating
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Advisors love the predictability and ROI of our client acquisition system.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Testimonials Grid */}
      <section className="bg-gray-50 py-12 sm:py-16">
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
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 relative"
              >
                <Quote className="absolute top-6 right-6 h-8 w-8 text-[#1A73E8]/20" />
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed italic text-lg">
                  "{testimonial.text}"
                </p>
                
                <div className="bg-[#1A73E8]/10 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-[#1A73E8] mb-2">Key Result:</h4>
                  <p className="text-gray-800 font-medium">{testimonial.results}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="bg-red-50 p-3 rounded-lg">
                    <h5 className="font-semibold text-red-800 mb-1">Before:</h5>
                    <p className="text-red-700">{testimonial.beforeAfter.before}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <h5 className="font-semibold text-green-800 mb-1">After:</h5>
                    <p className="text-green-700">{testimonial.beforeAfter.after}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.company} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1A73E8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 leading-tight">
              Ready to Join Them?
            </h2>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 leading-relaxed">
              Start your own success story with our proven client acquisition system.
            </p>

            <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#1A73E8] bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl">
              <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-lg font-semibold text-[#1A73E8]">
                Book Your Strategy Call
              </a>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}