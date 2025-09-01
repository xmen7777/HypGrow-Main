import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Clock, MessageSquare, Calendar } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact HypGrow LLC - Get Started with Financial Advisor Lead Generation',
  description: 'Ready to transform your practice? Contact us at +1 332-244-2025 or hello@hypgrow.com. Book a strategy call to discuss your client acquisition goals.',
  keywords: 'contact HypGrow, financial advisor consultation, lead generation contact, book strategy call, advisor marketing consultation',
  openGraph: {
    title: 'Contact HypGrow LLC - Get Started with Financial Advisor Lead Generation',
    description: 'Ready to transform your practice? Contact us at +1 332-244-2025 or hello@hypgrow.com.',
    url: 'https://main.hypgrow.com/contact',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com/contact',
  },
};

export default function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 332-244-2025',
      description: 'Mon-Fri, 9am-6pm EST'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'hello@hypgrow.com',
      description: 'We respond within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Office',
      details: '30 N Gould St Ste R',
      description: 'Sheridan, WY 82801 USA'
    }
  ];

  const faqs = [
    {
      question: 'How quickly can I expect to see results?',
      answer: 'Most clients see their first qualified leads within 2-3 weeks of campaign launch. Our Precision Access Plan delivers all 10 leads within 30 days, guaranteed.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      
      {/* Main Contact Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Send Us a Message
              </h2>
              
              <div className="bg-white rounded-2xl shadow-lg p-2" style={{ height: '701px' }}>
                <iframe
                  src="https://link.hypgrow.com/widget/form/i0mgJpQ6m8vWe229zbqq"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: '12px'
                  }}
                  id="inline-i0mgJpQ6m8vWe229zbqq" 
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Bolt Form"
                  data-height="701"
                  data-layout-iframe-id="inline-i0mgJpQ6m8vWe229zbqq"
                  data-form-id="i0mgJpQ6m8vWe229zbqq"
                  title="Bolt Form"
                />
                <script src="https://link.hypgrow.com/js/form_embed.js"></script>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Prefer to Talk?
              </h2>
              
              <div className="space-y-6 mb-12">
                <div className="bg-[#1A73E8]/10 p-6 rounded-2xl">
                  <div className="flex items-center mb-4">
                    <Calendar className="h-6 w-6 text-[#1A73E8] mr-3" />
                    <h3 className="text-xl font-bold text-gray-900">Book a Strategy Call</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Schedule a 30-minute call to discuss your practice goals and see if we're a good fit.
                  </p>
                  <button className="bg-[#1A73E8] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1557B0] transition-colors duration-200">
                    <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer">
                      Schedule Now
                    </a>
                  </button>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl">
                  <div className="flex items-center mb-4">
                    <MessageSquare className="h-6 w-6 text-[#1A73E8] mr-3" />
                    <h3 className="text-xl font-bold text-gray-900">Quick Questions?</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Call us directly for immediate answers about our services and pricing.
                  </p>
                  <a 
                    href="tel:+13322442025"
                    className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 inline-block"
                  >
                    Call +1 332-244-2025
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our services.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}