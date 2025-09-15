import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Clock, FileText, Image, File } from 'lucide-react';
import { Card, CardContent, CardFooter } from '../ui/Card';
import { Note } from '../../types';

interface NoteCardProps {
  note: Note;
  onLike?: (id: string) => void;
}

export function NoteCard({ note, onLike }: NoteCardProps) {
  const truncate = (text: string, length: number) => {
    return text.length > length ? text.substring(0, length) + '...' : text;
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getAttachmentIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="h-4 w-4" />;
      case 'pdf':
        return <FileText className="h-4 w-4" />;
      default:
        return <File className="h-4 w-4" />;
    }
  };

  return (
    <Card 
      className="h-full flex flex-col hover:translate-y-[-4px] transition-all duration-300"
      hoverable
    >
      <CardContent className="flex-1">
        <Link to={`/notes/${note.id}`} className="block">
          <div className="flex items-center space-x-2 mb-3">
            {note.tags && note.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
            {note.title}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-3 mb-4">
            {truncate(note.content, 150)}
          </p>

          {note.attachments && note.attachments.length > 0 && (
            <div className="flex items-center space-x-2 mb-4">
              {note.attachments.map((attachment, index) => (
                <div key={index} className="flex items-center text-gray-500">
                  {getAttachmentIcon(attachment.type)}
                </div>
              ))}
              <span className="text-sm text-gray-500">
                {note.attachments.length} attachment{note.attachments.length !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </Link>
          
        {note.author && (
          <div className="flex items-center space-x-2 mt-auto">
            <img 
              src={note.author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(note.author.name)}`}
              alt={note.author.name} 
              className="h-8 w-8 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium text-gray-900">{note.author.name}</p>
              <div className="flex items-center text-xs text-gray-500">
                <Clock className="h-3 w-3 mr-1" />
                <span>{formatDate(note.createdAt)}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="border-t border-gray-100 pt-3 flex justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onLike && onLike(note.id)}
            className="flex items-center text-gray-500 hover:text-red-500 transition-colors"
          >
            <Heart className="h-4 w-4 mr-1" />
            <span className="text-xs">{note.likes}</span>
          </button>
          <div className="flex items-center text-gray-500">
            <Eye className="h-4 w-4 mr-1" />
            <span className="text-xs">{note.views}</span>
          </div>
        </div>
        
        {!note.isPublic && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
            Private
          </span>
        )}
      </CardFooter>
    </Card>
  );
}