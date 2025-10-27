import Link from 'next/link';
import { createClient } from '../../supabase/server';
import { Button } from './ui/button';
import UserProfile from './user-profile';
import { Mountain } from 'lucide-react';

export default async function Navbar() {
  const supabase = createClient();
  const { data: { user } } = await (await supabase).auth.getUser();

  return (
    <nav className="w-full border-b border-green-100 bg-white/95 backdrop-blur-sm py-4 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" prefetch className="flex items-center gap-2 text-2xl font-bold text-green-800">
          <Mountain className="w-8 h-8 text-green-700" />
          <span>Madagascar Tours</span>
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#routes" className="text-gray-700 hover:text-green-700 font-medium transition-colors">
            Routes
          </Link>
          <Link href="#testimonials" className="text-gray-700 hover:text-green-700 font-medium transition-colors">
            Testimonials
          </Link>
          <Link href="#quote" className="text-gray-700 hover:text-green-700 font-medium transition-colors">
            Get Quote
          </Link>
        </div>
        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50">
                  Dashboard
                </Button>
              </Link>
              <UserProfile />
            </>
          ) : (
            <>
              <Link href="/sign-in" className="hidden md:block">
                <Button variant="ghost" className="text-gray-700 hover:text-green-700">
                  Sign In
                </Button>
              </Link>
              <Link href="#quote">
                <Button className="bg-green-700 hover:bg-green-800 text-white">
                  Plan My Trek
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}