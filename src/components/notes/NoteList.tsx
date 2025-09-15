import React from 'react';
import { NoteCard } from './NoteCard';
import { Note } from '../../types';
import { useNotes } from '../../context/NoteContext';

interface NoteListProps {
  notes: Note[];
  columns?: number;
  emptyMessage?: string;
}

export function NoteList({ notes, columns = 3, emptyMessage = "No notes found" }: NoteListProps) {
  const { likeNote } = useNotes();
  
  const columnClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }[columns];

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <p className="text-gray-500 mb-4">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`grid ${columnClass} gap-6`}>
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onLike={likeNote} />
      ))}
    </div>
  );
}