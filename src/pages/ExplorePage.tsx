import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { useNotes } from '../context/NoteContext';
import { NoteList } from '../components/notes/NoteList';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function ExplorePage() {
  const { publicNotes } = useNotes();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  // Extract all unique tags from public notes
  const allTags = Array.from(
    new Set(
      publicNotes.flatMap(note => note.tags)
    )
  ).sort();

  // Filter notes based on search term and selected tags
  const filteredNotes = publicNotes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      note.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTags = 
      selectedTags.length === 0 || 
      selectedTags.some(tag => note.tags.includes(tag));
    
    return matchesSearch && matchesTags;
  });

  // Sort notes based on selected sort option
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else {
      return b.likes - a.likes;
    }
  });

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Explore Notes</h1>
        <p className="text-gray-600 mb-6">
          Discover notes shared by the community on various topics.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Input
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              fullWidth
              className="pr-10"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'recent' ? 'primary' : 'outline'}
              onClick={() => setSortBy('recent')}
            >
              Most Recent
            </Button>
            <Button
              variant={sortBy === 'popular' ? 'primary' : 'outline'}
              onClick={() => setSortBy('popular')}
            >
              Most Popular
            </Button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 order-2 lg:order-1">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Filter by Tags</h2>
              {selectedTags.length > 0 && (
                <button 
                  onClick={() => setSelectedTags([])}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Clear all
                </button>
              )}
            </div>
            
            <div className="space-y-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`inline-block mr-2 mb-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-3 order-1 lg:order-2">
          <NoteList 
            notes={sortedNotes} 
            columns={2}
            emptyMessage="No notes found matching your search criteria."
          />
        </div>
      </div>
    </div>
  );
}