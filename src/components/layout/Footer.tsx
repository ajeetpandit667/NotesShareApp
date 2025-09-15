import React from 'react';
import { BookOpen, Twitter, Instagram, Github as GitHub } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">NoteShare</span>
            </Link>
            <p className="mt-2 text-sm text-gray-500">
              Share your knowledge, access insights from others. A platform for collaborative learning.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <GitHub className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Product</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/features" className="text-gray-500 hover:text-gray-700">Features</Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-500 hover:text-gray-700">Pricing</Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-500 hover:text-gray-700">FAQ</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/about" className="text-gray-500 hover:text-gray-700">About</Link>
              </li>
              <li>
                <Link to="/team" className="text-gray-500 hover:text-gray-700">Team</Link>
              </li>
              <li>
                <Link to="/careers" className="text-gray-500 hover:text-gray-700">Careers</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-500 hover:text-gray-700">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Resources</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/help" className="text-gray-500 hover:text-gray-700">Help Center</Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-500 hover:text-gray-700">Privacy</Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-500 hover:text-gray-700">Terms</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} NoteShare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}