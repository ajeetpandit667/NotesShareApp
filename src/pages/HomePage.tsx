import React from 'react';
import { ArrowRight, BookOpen, Shield, Users, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { NoteList } from '../components/notes/NoteList';
import { useNotes } from '../context/NoteContext';

export function HomePage() {
  const { publicNotes } = useNotes();
  const featuredNotes = publicNotes.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Share Knowledge, <br />Discover Insights
          </h1>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            A collaborative platform to create, share, and discover notes on any topic.
            Expand your knowledge through the insights of others.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto px-8">
                Get Started
              </Button>
            </Link>
            <Link to="/explore">
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 bg-white/10 border-white/20 hover:bg-white/20">
                Explore Notes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose NoteShare?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A modern platform designed for sharing and discovering knowledge in a collaborative environment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg text-center transform transition duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600 mb-4">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rich Note Taking</h3>
              <p className="text-gray-600">
                Create beautiful, organized notes with support for rich text, code snippets, and more.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg text-center transform transition duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-purple-100 text-purple-600 mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Knowledge</h3>
              <p className="text-gray-600">
                Discover insights from others and learn from a diverse community of knowledge sharers.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg text-center transform transition duration-300 hover:scale-105">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-teal-100 text-teal-600 mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Privacy Control</h3>
              <p className="text-gray-600">
                Full control over your notes with privacy settings that let you decide what to share.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Notes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Notes</h2>
            <Link to="/explore" className="text-blue-600 hover:text-blue-700 flex items-center">
              <span>View all</span>
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <NoteList notes={featuredNotes} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-500 to-blue-500 py-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start sharing your knowledge?</h2>
          <p className="text-lg opacity-90 mb-8">
            Join thousands of users who are already creating and sharing notes on NoteShare.
          </p>
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8">
              Create Your Free Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}