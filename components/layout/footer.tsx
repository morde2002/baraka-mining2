import Link from "next/link"
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const services = [
  { name: "Sustainable Mining", href: "/mine" },
  { name: "Gemstone Trading", href: "/gems" },
  { name: "Expert Consultation", href: "/contact" },
  { name: "Global Export", href: "/contact" },
]

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Story", href: "/story" },
  { name: "The Mine", href: "/mine" },
  { name: "Contact", href: "/contact" },
]

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white py-20">
      <div className="container mx-auto px-4">
        {/* Gem Divider */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4">
            <div className="w-2 h-2 bg-amber-400 rounded-full transform rotate-45" />
            <div className="w-3 h-3 bg-emerald-400 rounded-full transform rotate-45" />
            <div className="w-4 h-4 bg-amber-400 rounded-full transform rotate-45" />
            <div className="w-3 h-3 bg-emerald-400 rounded-full transform rotate-45" />
            <div className="w-2 h-2 bg-amber-400 rounded-full transform rotate-45" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <img 
              src="/baraka-mining-logo2.jpg" 
              alt="BARAKA Mining & Minerals Logo" 
              className="h-[120px] w-auto mb-4" 
            />
            <h3 className="text-2xl font-bold font-serif mb-6">BARAKA Mining & Minerals</h3>
            <p className="text-emerald-100 leading-relaxed mb-8">
              Premium tsavorite gemstones from the heart of Kenya's Taita Hills. Sustainable mining practices supporting
              local communities.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-400 rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-6 font-serif">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="text-emerald-100 hover:text-amber-400 transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-6 font-serif">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-emerald-100">
                <MapPin className="text-red-500 mr-3 h-5 w-5" />
                <a 
                  href="https://maps.google.com/?q=Voi,+Taita+Taveta,+Kenya" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-emerald-700 transition-colors"
                >
                  Voi, Taita Taveta, Kenya
                </a>
              </li>
              <li className="flex items-center text-emerald-100">
                <Phone className="text-green-500 mr-3 h-5 w-5" />
                <a 
                  href="tel:+254799445800"
                  className="hover:text-emerald-700 transition-colors"
                >
                  +254 799 445 800
                </a>
              </li>
              <li className="flex items-center text-emerald-100">
                <Mail className="text-blue-500 mr-3 h-5 w-5" />
                <a 
                  href="mailto:barakaminingmi4@gmail.com"
                  className="hover:text-emerald-700 transition-colors"
                >
                  barakaminingmi4@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-700 pt-8 text-center">
          <p className="text-emerald-200">
            &copy; 2025 Baraka Mining & Minerals LTD. All rights reserved. | Sustainably sourced • Ethically traded | 
            Designed by{" "}
            <a 
              href="#" 
              className="text-emerald-100 hover:text-emerald-700 transition-colors underline"
            >
              XeleratedTech Inc
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
