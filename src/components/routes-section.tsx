import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, TrendingUp } from 'lucide-react';

export default function RoutesSection() {
  const routes = [
    {
      id: 'marangu',
      name: 'Marangu Route',
      nickname: 'Coca-Cola Route',
      duration: '5-6 days',
      difficulty: 'Moderate',
      image: 'https://images.unsplash.com/photo-1650668302197-7f556c34cb91?w=800&q=80',
      description: 'The only route with hut accommodation, offering a more comfortable trekking experience.',
      successRate: '85%'
    },
    {
      id: 'machame',
      name: 'Machame Route',
      nickname: 'Whiskey Route',
      duration: '6-7 days',
      difficulty: 'Challenging',
      image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80',
      description: 'The most popular and scenic route with excellent acclimatization profile.',
      successRate: '92%'
    },
    {
      id: 'lemosho',
      name: 'Lemosho Route',
      nickname: 'Scenic Route',
      duration: '7-8 days',
      difficulty: 'Moderate',
      image: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=800&q=80',
      description: 'Offers stunning views and excellent acclimatization with lower traffic.',
      successRate: '95%'
    },
    {
      id: 'rongai',
      name: 'Rongai Route',
      nickname: 'Northern Route',
      duration: '6-7 days',
      difficulty: 'Moderate',
      image: 'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=800&q=80',
      description: 'The only route approaching from the north, offering unique perspectives.',
      successRate: '88%'
    }
  ];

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
    <section id="routes" className="py-20 bg-gradient-to-b from-green-50/50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Route</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each route offers a unique experience. Select the one that matches your adventure style and fitness level.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {routes.map((route) => (
            <Card key={route.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-green-300 rounded-2xl group">
              <CardHeader className="p-0 relative">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={route.image} 
                    alt={route.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-600 text-white border-0 shadow-lg">
                      {route.successRate} Success
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{route.name}</h3>
                <p className="text-sm text-green-700 font-medium mb-4">{route.nickname}</p>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{route.duration}</span>
                  </div>
                  <Badge variant="outline" className={getDifficultyColor(route.difficulty)}>
                    {route.difficulty}
                  </Badge>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed">{route.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Link href={`/routes/${route.id}`} className="w-full">
                  <Button className="w-full bg-green-700 hover:bg-green-800 text-white rounded-xl">
                    View Details
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
