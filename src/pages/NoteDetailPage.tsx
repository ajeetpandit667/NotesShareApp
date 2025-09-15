import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Heart, Eye, Share2, Lock, Globe, FileText, Image, File } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import { useNotes } from '../context/NoteContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { NoteEditor } from '../components/notes/NoteEditor';
import { Attachment } from '../types';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

export function NoteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getNote, updateNote, deleteNote, likeNote } = useNotes();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedAttachment, setSelectedAttachment] = useState<Attachment | null>(null);
  const [numPages, setNumPages] = useState<number | null>(null);
  
  const note = id ? getNote(id) : undefined;
  const isOwner = user && note && user.id === note.authorId;
  const canView = note?.isPublic || isOwner;
  
  useEffect(() => {
    if (!note) {
      navigate('/not-found', { replace: true });
    }
  }, [note, navigate]);
  
  if (!note || !canView) {
    return null;
  }

  const handleEdit = () => {
    setIsEditing(true);
    setShowDeleteConfirm(false);
  };
  
  const handleSaveEdit = (updatedNote: Partial<typeof note>) => {
    updateNote(note.id, updatedNote);
    setIsEditing(false);
  };
  
  const handleDelete = () => {
    if (showDeleteConfirm) {
      deleteNote(note.id);
      navigate('/my-notes', { replace: true });
    } else {
      setShowDeleteConfirm(true);
    }
  };
  
  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  const getAttachmentIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="h-5 w-5" />;
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      default:
        return <File className="h-5 w-5" />;
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderAttachmentPreview = (attachment: Attachment) => {
    switch (attachment.type) {
      case 'image':
        return (
          <div className="flex justify-center">
            <img 
              src={attachment.url} 
              alt={attachment.filename}
              className="max-w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        );
      case 'pdf':
        return (
          <div className="flex justify-center">
            <Document
              file={attachment.url}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              className="max-w-full"
            >
              <Page pageNumber={1} width={600} />
            </Document>
          </div>
        );
      default:
        return (
          <div className="text-center p-8 bg-gray-50 rounded-lg">
            <File className="h-12 w-12 mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600">Preview not available</p>
            <a 
              href={attachment.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 mt-2 inline-block"
            >
              Open file
            </a>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link to={isOwner ? '/my-notes' : '/explore'} className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700">
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span>Back to {isOwner ? 'My Notes' : 'Explore'}</span>
        </Link>
      </div>
      
      {isEditing ? (
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Edit Note</h2>
          <NoteEditor
            initialNote={note}
            onSave={handleSaveEdit}
            onCancel={() => setIsEditing(false)}
          />
        </Card>
      ) : (
        <>
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center mb-2">
                {note.isPublic ? (
                  <Globe className="h-4 w-4 text-green-600 mr-2" />
                ) : (
                  <Lock className="h-4 w-4 text-gray-500 mr-2" />
                )}
                <span className="text-sm text-gray-500">
                  {note.isPublic ? 'Public note' : 'Private note'}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900">{note.title}</h1>
            </div>
            
            {isOwner && (
              <div className="flex space-x-2">
                <Button variant="outline" onClick={handleEdit}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="danger" onClick={handleDelete}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  {showDeleteConfirm ? 'Confirm' : 'Delete'}
                </Button>
                {showDeleteConfirm && (
                  <Button variant="outline" onClick={handleCancelDelete}>
                    Cancel
                  </Button>
                )}
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4 mb-6">
            {note.author && (
              <div className="flex items-center">
                <img
                  src={note.author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(note.author.name)}`}
                  alt={note.author.name}
                  className="h-10 w-10 rounded-full mr-2 object-cover border border-gray-200"
                />
                <div>
                  <div className="font-medium text-gray-900">{note.author.name}</div>
                  <div className="text-xs text-gray-500">
                    Published on {formatDate(note.createdAt)}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2 mb-4">
            {note.tags && note.tags.map((tag, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <Card className="mb-6 overflow-hidden">
            <CardContent className="p-6">
              <div className="prose max-w-none">
                {note.content.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </CardContent>
          </Card>

          {note.attachments && note.attachments.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-4">Attachments</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {note.attachments.map((attachment, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedAttachment?.id === attachment.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => setSelectedAttachment(attachment)}
                  >
                    <div className="flex items-center space-x-2">
                      {getAttachmentIcon(attachment.type)}
                      <span className="text-sm truncate">{attachment.filename}</span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedAttachment && (
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium">{selectedAttachment.filename}</h3>
                    <a
                      href={selectedAttachment.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 text-sm"
                    >
                      Open in new tab
                    </a>
                  </div>
                  <Card className="p-4">
                    {renderAttachmentPreview(selectedAttachment)}
                  </Card>
                </div>
              )}
            </div>
          )}
          
          <div className="flex items-center justify-between border-t border-gray-200 pt-4">
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => likeNote(note.id)}
                className="flex items-center text-gray-500 hover:text-red-500 transition-colors"
              >
                <Heart className="h-5 w-5 mr-1" />
                <span>{note.likes}</span>
              </button>
              <div className="flex items-center text-gray-500">
                <Eye className="h-5 w-5 mr-1" />
                <span>{note.views}</span>
              </div>
            </div>
            
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </>
      )}
    </div>
  );
}