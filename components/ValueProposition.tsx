import { Target, Users, BarChart3 } from 'lucide-react';

export default function ValueProposition() {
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
  );
}