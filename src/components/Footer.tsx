import React from 'react'
import { Leaf, Facebook, Instagram, Twitter, Mail } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-800 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="bg-emerald-500 rounded-full p-2 mr-3">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">Wellness Trove</span>
            </div>
            <p className="text-stone-400 mb-4 max-w-md">
              Discover your trove of wellness wisdom through evidence-based nutrition, 
              lifestyle, and family-focused content designed to support your journey to better health.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-stone-400 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-stone-400 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-stone-400 hover:text-emerald-500 cursor-pointer transition-colors" />
              <Mail className="h-5 w-5 text-stone-400 hover:text-emerald-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Articles</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Guides</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Shop</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">About</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Nutrition</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Wellness</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Lifestyle</a></li>
              <li><a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Kids & Family</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-stone-400 text-sm mb-4 md:mb-0">
            © 2024 Wellness Trove. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Terms of Service</a>
            <a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">Disclaimer</a>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-stone-700">
          <p className="text-stone-500 text-xs text-center">
            <strong>Disclaimer:</strong> The information provided on this website is for educational purposes only and is not intended as medical advice. 
            Always consult with a healthcare professional before making changes to your diet or lifestyle.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
