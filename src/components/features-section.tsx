import { Shield, Users, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export default function FeaturesSection() {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-green-700" />,
      title: "Expert Guides",
      description: "Certified mountain guides with 10+ years of experience ensuring your safety and success."
    },
    {
      icon: <Users className="w-8 h-8 text-green-700" />,
      title: "Small Groups",
      description: "Intimate group sizes for personalized attention and a better trekking experience."
    },
    {
      icon: <Award className="w-8 h-8 text-green-700" />,
      title: "98% Success Rate",
      description: "Industry-leading summit success rate through proper acclimatization and support."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Trek with Us</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We combine expertise, safety, and unforgettable experiences to make your Kilimanjaro dream a reality.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 border-green-100 hover:border-green-300 transition-all hover:shadow-lg rounded-2xl bg-gradient-to-br from-white to-green-50/30">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
