import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-6">HypGrow LLC</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              The leading client acquisition partner for financial advisors. We help you turn Google searches into high-net-worth clients through our proven done-for-you system.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-[#1A73E8] mr-3" />
                <span className="text-gray-300">+1 332-244-2025</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-[#1A73E8] mr-3" />
                <span className="text-gray-300">hello@hypgrow.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-[#1A73E8] mr-3 mt-0.5" />
                <div className="text-gray-300">
                  <p>30 N Gould St Ste R</p>
                  <p>Sheridan, WY 82801 USA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div id="about">
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <div className="space-y-3">
              <a href="/" className="block text-gray-300 hover:text-white transition-colors duration-200">
                Home
              </a>
              <a href="/how-it-works" className="block text-gray-300 hover:text-white transition-colors duration-200">
                How It Works
              </a>
              <a href="/plans" className="block text-gray-300 hover:text-white transition-colors duration-200">
                Plans & Pricing
              </a>
              <a href="/roi" className="block text-gray-300 hover:text-white transition-colors duration-200">
                ROI
              </a>
              <a href="/testimonials" className="block text-gray-300 hover:text-white transition-colors duration-200">
                Testimonials
              </a>
              <a href="/about" className="block text-gray-300 hover:text-white transition-colors duration-200">
                About
              </a>
              <a href="/contact" className="block text-gray-300 hover:text-white transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} HypGrow LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}