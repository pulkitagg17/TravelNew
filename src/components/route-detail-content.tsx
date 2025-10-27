'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Calendar, 
  TrendingUp, 
  MapPin, 
  CheckCircle2, 
  Mountain,
  Clock,
  ArrowRight
} from 'lucide-react';

interface ItineraryDay {
  day: number;
  title: string;
  elevation: string;
  distance: string;
  time: string;
  description: string;
}

interface RouteData {
  id: string;
  name: string;
  nickname: string;
  duration: string;
  difficulty: string;
  distance: string;
  successRate: string;
  image: string;
  description: string;
  highlights: string[];
  itinerary: ItineraryDay[];
}

export default function RouteDetailContent({ route }: { route: RouteData }) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Moderate':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Challenging':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px]">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${route.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-white/20">
              <Mountain className="w-4 h-4" />
              <span className="text-sm font-medium">{route.nickname}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{route.name}</h1>
            <p className="text-xl text-gray-200 mb-8">{route.description}</p>
            
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <div className="text-sm text-gray-300">Duration</div>
                <div className="font-bold">{route.duration}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <div className="text-sm text-gray-300">Distance</div>
                <div className="font-bold">{route.distance}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <div className="text-sm text-gray-300">Success Rate</div>
                <div className="font-bold text-green-400">{route.successRate}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <div className="text-sm text-gray-300">Difficulty</div>
                <div className="font-bold">{route.difficulty}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info & CTA */}
      <section className="py-8 bg-green-600 text-white sticky top-[73px] z-40 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">{route.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                <Badge variant="outline" className="border-white text-white">
                  {route.difficulty}
                </Badge>
              </div>
            </div>
            <Link href="#quote">
              <Button size="lg" className="bg-white text-green-700 hover:bg-gray-100">
                Request Quote for This Route
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Route Highlights</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {route.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Itinerary Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Day-by-Day Itinerary</h2>
            <p className="text-gray-600 mb-12">
              Detailed breakdown of your journey to the summit and back.
            </p>
            
            <div className="space-y-6">
              {route.itinerary.map((day, index) => (
                <Card key={index} className="border-2 border-gray-100 hover:border-green-200 transition-all rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-6 md:w-32 flex md:flex-col items-center justify-center gap-2">
                        <span className="text-sm font-medium">Day</span>
                        <span className="text-4xl font-bold">{day.day}</span>
                      </div>
                      <div className="p-6 flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{day.title}</h3>
                        
                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Mountain className="w-4 h-4 text-green-600" />
                            <span>{day.elevation}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-green-600" />
                            <span>{day.distance}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-green-600" />
                            <span>{day.time}</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 leading-relaxed">{day.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="quote" className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to Trek the {route.name}?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Get a personalized quote for this route. Our team will respond within 24 hours with pricing and availability.
            </p>
            <Link href="/#quote">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-full shadow-xl">
                Get Your Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
