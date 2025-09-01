import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
            Turn Google Searches<br />
            <span className="text-[#1A73E8]">Into HNI Clients</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            We build and run your complete client acquisition engine — ads, funnels, CRM — all done-for-you.
          </p>

          <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#1A73E8] rounded-lg hover:bg-[#1557B0] transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Book a Strategy Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}