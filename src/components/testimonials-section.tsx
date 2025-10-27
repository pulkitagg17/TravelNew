import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'United States',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      rating: 5,
      text: 'An absolutely incredible experience! The guides were knowledgeable, supportive, and made sure we were safe every step of the way. Reaching the summit was a dream come true.',
      route: 'Machame Route'
    },
    {
      name: 'David Chen',
      location: 'Singapore',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      rating: 5,
      text: 'The Lemosho route was spectacular. The scenery was breathtaking and the pacing was perfect for acclimatization. Highly recommend KiliTrek for anyone considering this adventure.',
      route: 'Lemosho Route'
    },
    {
      name: 'Emma Williams',
      location: 'United Kingdom',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      rating: 5,
      text: 'Professional, organized, and genuinely caring team. They went above and beyond to ensure our comfort and success. The summit sunrise was worth every challenging step!',
      route: 'Rongai Route'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Trekker Stories</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from adventurers who've conquered Kilimanjaro with us.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 border-gray-100 hover:border-green-200 transition-all hover:shadow-lg rounded-2xl relative overflow-hidden">
              <div className="absolute top-4 right-4 text-green-100">
                <Quote className="w-12 h-12" />
              </div>
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-16 h-16 border-2 border-green-200">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  "{testimonial.text}"
                </p>
                
                <div className="text-sm text-green-700 font-medium">
                  {testimonial.route}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
