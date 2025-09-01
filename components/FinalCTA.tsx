import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="bg-[#1A73E8] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 leading-tight">
            Ready to Fill Your Calendar<br />
            With HNI Clients?
          </h2>
          
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12 leading-relaxed">
            Join the financial advisors who are scaling their practices with our proven client acquisition system.
          </p>

          <button className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-[#1A73E8] bg-white rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl hover:shadow-2xl">
            <a href="https://hni.hypgrow.com/book-your-call-5601-2889" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-lg font-semibold text-[#1A73E8]">
              Book Your Call
            </a>
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}