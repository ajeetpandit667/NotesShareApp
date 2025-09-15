import React, { useState } from 'react';
import { Plus, FileText } from 'lucide-react';
import { useNotes } from '../context/NoteContext';
import { NoteList } from '../components/notes/NoteList';
import { NoteEditor } from '../components/notes/NoteEditor';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Note } from '../types';

export function MyNotesPage() {
  const { userNotes, createNote, updateNote } = useNotes();
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Partial<Note> | null>(null);
  
  const handleCreateNote = () => {
    setIsCreating(true);
    setIsEditing(false);
    setCurrentNote(null);
  };
  
  const handleSaveNote = (note: Partial<Note>) => {
    if (currentNote && currentNote.id) {
      updateNote(currentNote.id, note);
    } else {
      createNote(note as Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'authorId' | 'author' | 'likes' | 'views'>);
    }
    setIsCreating(false);
    setIsEditing(false);
    setCurrentNote(null);
  };
  
  const handleCancelEdit = () => {
    setIsCreating(false);
    setIsEditing(false);
    setCurrentNote(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Notes</h1>
          <p className="text-gray-600">
            Create, manage, and organize your personal notes.
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <Button onClick={handleCreateNote}>
            <Plus className="h-4 w-4 mr-2" />
            Create Note
          </Button>
        </div>
      </div>
      
      {(isCreating || isEditing) && (
        <Card className="mb-8 p-6 animate-in fade-in duration-300">
          <h2 className="text-xl font-semibold mb-4">
            {isCreating ? 'Create a New Note' : 'Edit Note'}
          </h2>
          <NoteEditor
            initialNote={currentNote || {}}
            onSave={handleSaveNote}
            onCancel={handleCancelEdit}
          />
        </Card>
      )}
      
      {userNotes.length === 0 && !isCreating ? (
        <div className="text-center py-12 px-4 bg-gray-50 rounded-lg">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No notes yet</h3>
          <p className="text-gray-500 mb-4">
            You haven't created any notes yet. Start by creating your first note.
          </p>
          <Button onClick={handleCreateNote}>
            <Plus className="h-4 w-4 mr-2" />
            Create Note
          </Button>
        </div>
      ) : (
        <NoteList 
          notes={userNotes} 
          emptyMessage="You haven't created any notes yet."
        />
      )}
    </div>
  );
}