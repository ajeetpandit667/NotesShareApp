import React, { createContext, useContext, useState, useEffect } from 'react';
import { Note, User } from '../types';
import { useAuth } from './AuthContext';

interface NoteContextType {
  notes: Note[];
  userNotes: Note[];
  publicNotes: Note[];
  getNote: (id: string) => Note | undefined;
  createNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'authorId' | 'author' | 'likes' | 'views'>) => void;
  updateNote: (id: string, note: Partial<Omit<Note, 'id' | 'authorId' | 'author'>>) => void;
  deleteNote: (id: string) => void;
  likeNote: (id: string) => void;
}

const NoteContext = createContext<NoteContextType | undefined>(undefined);

// Mock data for demonstration purposes
const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Product designer and hobbyist photographer',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Software engineer passionate about React and design systems',
  },
];

const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'React Hooks Overview',
    content: 'Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class. This page describes the built-in Hooks in React.',
    createdAt: '2023-09-15T10:30:00Z',
    updatedAt: '2023-09-16T08:45:00Z',
    isPublic: true,
    tags: ['react', 'javascript', 'frontend'],
    authorId: '1',
    author: MOCK_USERS[0],
    likes: 42,
    views: 156,
  },
  {
    id: '2',
    title: 'Tailwind CSS Tips and Tricks',
    content: 'Tailwind CSS is a utility-first CSS framework packed with classes like flex, pt-4, text-center and rotate-90 that can be composed to build any design, directly in your markup.',
    createdAt: '2023-08-20T14:15:00Z',
    updatedAt: '2023-08-22T16:30:00Z',
    isPublic: true,
    tags: ['css', 'tailwind', 'design', 'frontend'],
    authorId: '2',
    author: MOCK_USERS[1],
    likes: 38,
    views: 142,
  },
  {
    id: '3',
    title: 'TypeScript Best Practices',
    content: 'TypeScript adds optional static typing to JavaScript. It helps catch errors early through a type system and enhances code quality and understandability.',
    createdAt: '2023-07-10T09:00:00Z',
    updatedAt: '2023-07-12T11:20:00Z',
    isPublic: true,
    tags: ['typescript', 'javascript', 'programming'],
    authorId: '1',
    author: MOCK_USERS[0],
    likes: 27,
    views: 98,
  },
  {
    id: '4',
    title: 'Personal Notes on System Design',
    content: 'This is a collection of my personal notes on designing scalable systems. Topics include load balancing, caching, database sharding, and microservices.',
    createdAt: '2023-06-05T16:45:00Z',
    updatedAt: '2023-06-05T16:45:00Z',
    isPublic: false,
    tags: ['system design', 'architecture', 'backend'],
    authorId: '2',
    author: MOCK_USERS[1],
    likes: 5,
    views: 18,
  },
];

export function NoteProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);

  const userNotes = notes.filter(note => note.authorId === user?.id);
  const publicNotes = notes.filter(note => note.isPublic);

  const getNote = (id: string) => {
    return notes.find(note => note.id === id);
  };

  const createNote = (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'authorId' | 'author' | 'likes' | 'views'>) => {
    if (!user) return;
    
    const newNote: Note = {
      ...note,
      id: String(notes.length + 1),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      authorId: user.id,
      author: user,
      likes: 0,
      views: 0,
    };
    
    setNotes([newNote, ...notes]);
  };

  const updateNote = (id: string, updates: Partial<Omit<Note, 'id' | 'authorId' | 'author'>>) => {
    setNotes(
      notes.map(note => 
        note.id === id 
          ? { 
              ...note, 
              ...updates, 
              updatedAt: new Date().toISOString() 
            } 
          : note
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const likeNote = (id: string) => {
    setNotes(
      notes.map(note => 
        note.id === id 
          ? { ...note, likes: note.likes + 1 } 
          : note
      )
    );
  };

  return (
    <NoteContext.Provider value={{ 
      notes, 
      userNotes, 
      publicNotes, 
      getNote, 
      createNote, 
      updateNote, 
      deleteNote,
      likeNote,
    }}>
      {children}
    </NoteContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NoteContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NoteProvider');
  }
  return context;
}