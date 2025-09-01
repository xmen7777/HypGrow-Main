import { TrendingUp, Shield, Settings } from 'lucide-react';

export default function ProblemStatement() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Predictable Pipeline',
      description: 'Stop relying on chance. We build a system that delivers HNI leads every month.',
    },
    {
      icon: Shield,
      title: 'High-Quality Leads',
      description: 'Every lead is pre-vetted by assets, timeline, and location. No wasted calls.',
    },
    {
      icon: Settings,
      title: 'Done-for-You System',
      description: 'We run the ads, funnels, and CRM so you can focus on closing clients.',
    },
  ];

  return (
    <section className="bg-gray-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-8">
            Referrals Don't Scale.
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Your calendar is empty because you're waiting on word-of-mouth. 
            We give you a predictable flow of HNI clients.
          </p>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-[#1A73E8]/10 rounded-xl mb-6 mx-auto">
                <feature.icon className="h-8 w-8 text-[#1A73E8]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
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
  );
}