import { notFound } from 'next/navigation';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import RouteDetailContent from '@/components/route-detail-content';

const routesData = {
  marangu: {
    id: 'marangu',
    name: 'Marangu Route',
    nickname: 'Coca-Cola Route',
    duration: '5-6 days',
    difficulty: 'Moderate',
    distance: '64 km',
    successRate: '85%',
    image: 'https://images.unsplash.com/photo-1650668302197-7f556c34cb91?w=1200&q=80',
    description: 'The Marangu Route is the oldest and most established route on Kilimanjaro. It is the only route that offers hut accommodation, making it a popular choice for those seeking more comfort during their trek.',
    highlights: [
      'Hut accommodation throughout the trek',
      'Gradual ascent profile',
      'Well-maintained trail',
      'Popular among first-time trekkers'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Marangu Gate to Mandara Hut',
        elevation: '1,860m to 2,700m',
        distance: '8 km',
        time: '4-5 hours',
        description: 'Begin your trek through the lush rainforest, home to colobus monkeys and diverse birdlife. The trail is well-maintained and relatively easy.'
      },
      {
        day: 2,
        title: 'Mandara Hut to Horombo Hut',
        elevation: '2,700m to 3,720m',
        distance: '12 km',
        time: '6-8 hours',
        description: 'Leave the rainforest behind and enter the moorland zone. Enjoy stunning views of Mawenzi Peak and the surrounding landscape.'
      },
      {
        day: 3,
        title: 'Horombo Hut (Acclimatization Day)',
        elevation: '3,720m',
        distance: 'Optional hike',
        time: 'Rest day',
        description: 'Spend an extra day at Horombo for acclimatization. Optional hike to Zebra Rocks for better altitude adjustment.'
      },
      {
        day: 4,
        title: 'Horombo Hut to Kibo Hut',
        elevation: '3,720m to 4,700m',
        distance: '10 km',
        time: '6-8 hours',
        description: 'Trek through the alpine desert zone. The landscape becomes more barren as you approach Kibo Hut, your base for the summit attempt.'
      },
      {
        day: 5,
        title: 'Kibo Hut to Uhuru Peak to Horombo Hut',
        elevation: '4,700m to 5,895m to 3,720m',
        distance: '22 km',
        time: '12-15 hours',
        description: 'Start your summit attempt at midnight. Reach Uhuru Peak at sunrise, then descend back to Horombo Hut for rest.'
      },
      {
        day: 6,
        title: 'Horombo Hut to Marangu Gate',
        elevation: '3,720m to 1,860m',
        distance: '20 km',
        time: '5-7 hours',
        description: 'Final descent through the moorland and rainforest back to Marangu Gate. Celebrate your achievement!'
      }
    ]
  },
  machame: {
    id: 'machame',
    name: 'Machame Route',
    nickname: 'Whiskey Route',
    duration: '6-7 days',
    difficulty: 'Challenging',
    distance: '62 km',
    successRate: '92%',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200&q=80',
    description: 'The Machame Route is the most popular route on Kilimanjaro, known for its scenic beauty and excellent acclimatization profile. The "climb high, sleep low" approach maximizes your chances of success.',
    highlights: [
      'Spectacular scenery and diverse landscapes',
      'Excellent acclimatization profile',
      'High summit success rate',
      'Challenging but rewarding terrain'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Machame Gate to Machame Camp',
        elevation: '1,800m to 3,000m',
        distance: '11 km',
        time: '5-7 hours',
        description: 'Trek through the dense montane rainforest on a winding trail. Watch for blue monkeys and various bird species.'
      },
      {
        day: 2,
        title: 'Machame Camp to Shira Camp',
        elevation: '3,000m to 3,840m',
        distance: '5 km',
        time: '4-6 hours',
        description: 'Leave the rainforest and enter the moorland zone. Cross the Shira Plateau with stunning views of Kibo Peak.'
      },
      {
        day: 3,
        title: 'Shira Camp to Barranco Camp via Lava Tower',
        elevation: '3,840m to 4,600m to 3,960m',
        distance: '10 km',
        time: '6-8 hours',
        description: 'Climb high to Lava Tower for acclimatization, then descend to Barranco Camp. This is a crucial acclimatization day.'
      },
      {
        day: 4,
        title: 'Barranco Camp to Karanga Camp',
        elevation: '3,960m to 4,035m',
        distance: '5 km',
        time: '4-5 hours',
        description: 'Tackle the famous Barranco Wall, then traverse ridges and valleys to Karanga Camp.'
      },
      {
        day: 5,
        title: 'Karanga Camp to Barafu Camp',
        elevation: '4,035m to 4,640m',
        distance: '4 km',
        time: '4-5 hours',
        description: 'Short but steep climb to Barafu Camp. Rest and prepare for the summit attempt.'
      },
      {
        day: 6,
        title: 'Barafu Camp to Uhuru Peak to Mweka Camp',
        elevation: '4,640m to 5,895m to 3,080m',
        distance: '17 km',
        time: '12-16 hours',
        description: 'Summit day! Start at midnight, reach Uhuru Peak at sunrise, then descend to Mweka Camp.'
      },
      {
        day: 7,
        title: 'Mweka Camp to Mweka Gate',
        elevation: '3,080m to 1,640m',
        distance: '10 km',
        time: '3-4 hours',
        description: 'Final descent through the rainforest to Mweka Gate. Receive your summit certificate!'
      }
    ]
  },
  lemosho: {
    id: 'lemosho',
    name: 'Lemosho Route',
    nickname: 'Scenic Route',
    duration: '7-8 days',
    difficulty: 'Moderate',
    distance: '70 km',
    successRate: '95%',
    image: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=1200&q=80',
    description: 'The Lemosho Route is considered the most scenic route on Kilimanjaro. It offers excellent acclimatization, lower traffic, and approaches the mountain from the west through pristine wilderness.',
    highlights: [
      'Most scenic route with diverse landscapes',
      'Excellent acclimatization opportunities',
      'Lower traffic and more solitude',
      'Highest success rate among all routes'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Londorossi Gate to Mti Mkubwa Camp',
        elevation: '2,100m to 2,750m',
        distance: '6 km',
        time: '3-4 hours',
        description: 'Drive to Londorossi Gate, then trek through pristine rainforest to Mti Mkubwa (Big Tree) Camp.'
      },
      {
        day: 2,
        title: 'Mti Mkubwa Camp to Shira 1 Camp',
        elevation: '2,750m to 3,500m',
        distance: '8 km',
        time: '5-6 hours',
        description: 'Emerge from the rainforest onto the Shira Plateau. Enjoy expansive views and unique flora.'
      },
      {
        day: 3,
        title: 'Shira 1 Camp to Shira 2 Camp',
        elevation: '3,500m to 3,850m',
        distance: '7 km',
        time: '4-5 hours',
        description: 'Gentle trek across the Shira Plateau with spectacular views of Kibo Peak.'
      },
      {
        day: 4,
        title: 'Shira 2 Camp to Barranco Camp via Lava Tower',
        elevation: '3,850m to 4,600m to 3,960m',
        distance: '10 km',
        time: '7-8 hours',
        description: 'Climb to Lava Tower for acclimatization, then descend to Barranco Camp through the alpine desert.'
      },
      {
        day: 5,
        title: 'Barranco Camp to Karanga Camp',
        elevation: '3,960m to 4,035m',
        distance: '5 km',
        time: '4-5 hours',
        description: 'Conquer the Barranco Wall and traverse to Karanga Camp with stunning views.'
      },
      {
        day: 6,
        title: 'Karanga Camp to Barafu Camp',
        elevation: '4,035m to 4,640m',
        distance: '4 km',
        time: '4-5 hours',
        description: 'Ascend to Barafu Camp, your base for the summit attempt. Rest and prepare.'
      },
      {
        day: 7,
        title: 'Barafu Camp to Uhuru Peak to Mweka Camp',
        elevation: '4,640m to 5,895m to 3,080m',
        distance: '17 km',
        time: '12-16 hours',
        description: 'Summit day! Midnight start, sunrise at Uhuru Peak, then long descent to Mweka Camp.'
      },
      {
        day: 8,
        title: 'Mweka Camp to Mweka Gate',
        elevation: '3,080m to 1,640m',
        distance: '10 km',
        time: '3-4 hours',
        description: 'Final descent to Mweka Gate. Celebrate your achievement and receive your certificate!'
      }
    ]
  },
  rongai: {
    id: 'rongai',
    name: 'Rongai Route',
    nickname: 'Northern Route',
    duration: '6-7 days',
    difficulty: 'Moderate',
    distance: '73 km',
    successRate: '88%',
    image: 'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=1200&q=80',
    description: 'The Rongai Route is the only route that approaches Kilimanjaro from the north, near the Kenyan border. It offers a more remote wilderness experience with less traffic and unique perspectives of the mountain.',
    highlights: [
      'Only route from the north side',
      'Less crowded and more remote',
      'Gradual ascent profile',
      'Unique wildlife viewing opportunities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Rongai Gate to Simba Camp',
        elevation: '1,950m to 2,625m',
        distance: '8 km',
        time: '4-5 hours',
        description: 'Begin your trek through farmland and pine forest. Watch for colobus monkeys and various bird species.'
      },
      {
        day: 2,
        title: 'Simba Camp to Second Cave',
        elevation: '2,625m to 3,450m',
        distance: '6 km',
        time: '3-4 hours',
        description: 'Trek through moorland with views of Kibo and the eastern ice fields on the crater rim.'
      },
      {
        day: 3,
        title: 'Second Cave to Kikelelwa Camp',
        elevation: '3,450m to 3,600m',
        distance: '6 km',
        time: '3-4 hours',
        description: 'Short day allowing for acclimatization. Enjoy views of the wilderness area.'
      },
      {
        day: 4,
        title: 'Kikelelwa Camp to Mawenzi Tarn Camp',
        elevation: '3,600m to 4,330m',
        distance: '5 km',
        time: '3-4 hours',
        description: 'Climb to Mawenzi Tarn, a beautiful alpine lake beneath the towering spires of Mawenzi Peak.'
      },
      {
        day: 5,
        title: 'Mawenzi Tarn to Kibo Hut',
        elevation: '4,330m to 4,700m',
        distance: '8 km',
        time: '5-6 hours',
        description: 'Cross the lunar desert of the Saddle between Mawenzi and Kibo to reach Kibo Hut.'
      },
      {
        day: 6,
        title: 'Kibo Hut to Uhuru Peak to Horombo Hut',
        elevation: '4,700m to 5,895m to 3,720m',
        distance: '22 km',
        time: '12-15 hours',
        description: 'Summit day! Midnight start, reach Uhuru Peak at sunrise, then descend to Horombo Hut.'
      },
      {
        day: 7,
        title: 'Horombo Hut to Marangu Gate',
        elevation: '3,720m to 1,860m',
        distance: '20 km',
        time: '5-7 hours',
        description: 'Final descent through moorland and rainforest to Marangu Gate. Receive your summit certificate!'
      }
    ]
  }
};

export default function RoutePage({ params }: { params: { slug: string } }) {
  const route = routesData[params.slug as keyof typeof routesData];

  if (!route) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <RouteDetailContent route={route} />
      <Footer />
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(routesData).map((slug) => ({
    slug,
  }));
}
