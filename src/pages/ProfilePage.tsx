import React, { useState } from 'react';
import { FileText, Users, Edit, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NoteContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { NoteList } from '../components/notes/NoteList';

export function ProfilePage() {
  const { user } = useAuth();
  const { userNotes } = useNotes();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
  });
  
  const publicNotes = userNotes.filter(note => note.isPublic);
  const privateNotes = userNotes.filter(note => !note.isPublic);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, update the user profile here
    setIsEditing(false);
  };
  
  if (!user) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card className="mb-8 overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
          <Button 
            variant="ghost" 
            size="sm"
            className="absolute top-4 right-4 bg-white/20 text-white hover:bg-white/30"
          >
            <Camera className="h-4 w-4 mr-2" />
            Change Cover
          </Button>
        </div>
        
        <CardContent className="relative px-6 pt-0">
          <div className="flex flex-col md:flex-row md:items-end -mt-16">
            <div className="flex-shrink-0 relative">
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
                alt={user.name}
                className="h-32 w-32 rounded-full border-4 border-white bg-white object-cover"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-1 bg-gray-100 hover:bg-gray-200"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="mt-6 md:mt-0 md:ml-6 flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(!isEditing)}
                  className="mt-4 md:mt-0"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
              
              <p className="mt-2 text-gray-600">
                {user.bio || 'No bio provided yet.'}
              </p>
              
              <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <FileText className="h-4 w-4 mr-1" />
                  <span>{userNotes.length} Notes</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  <span>0 Followers</span>
                </div>
              </div>
            </div>
          </div>
          
          {isEditing && (
            <div className="mt-6 border-t border-gray-200 pt-6">
              <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <Input
                    label="Name"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    fullWidth
                  />
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bio
                    </label>
                    <textarea
                      name="bio"
                      value={profile.bio}
                      onChange={handleChange}
                      rows={3}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">
                      Save Changes
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Public Notes</h2>
          <NoteList 
            notes={publicNotes} 
            emptyMessage="You haven't published any public notes yet."
          />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4">Private Notes</h2>
          <NoteList 
            notes={privateNotes} 
            emptyMessage="You haven't created any private notes yet."
          />
        </div>
      </div>
    </div>
  );
}