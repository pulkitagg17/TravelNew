import Link from 'next/link';
import { Mountain, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <Mountain className="w-8 h-8 text-green-500" />
              <span className="text-2xl font-bold">Madagascar Tours</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner for exploring Madagascar. Expert guides, proven routes, unforgettable experiences.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Routes Column */}
          <div>
            <h3 className="font-bold text-white mb-4 text-lg">Routes</h3>
            <ul className="space-y-3">
              <li><Link href="/routes/marangu" className="hover:text-green-500 transition-colors">Marangu Route</Link></li>
              <li><Link href="/routes/machame" className="hover:text-green-500 transition-colors">Machame Route</Link></li>
              <li><Link href="/routes/lemosho" className="hover:text-green-500 transition-colors">Lemosho Route</Link></li>
              <li><Link href="/routes/rongai" className="hover:text-green-500 transition-colors">Rongai Route</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-bold text-white mb-4 text-lg">Company</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-green-500 transition-colors">About Us</Link></li>
              <li><Link href="#testimonials" className="hover:text-green-500 transition-colors">Testimonials</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors">Safety Standards</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-bold text-white mb-4 text-lg">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@madagascartours.com" className="hover:text-green-500 transition-colors">
                  info@madagascartours.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <a href="tel:+261123456789" className="hover:text-green-500 transition-colors">
                  +261 123 456 789
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Antananarivo, Madagascar</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {currentYear} Madagascar Tours. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="hover:text-green-500 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-green-500 transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-green-500 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}