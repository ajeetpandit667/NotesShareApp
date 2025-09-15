export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface Attachment {
  id: string;
  filename: string;
  type: 'image' | 'pdf' | 'doc';
  url: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  isPublic: boolean;
  tags: string[];
  authorId: string;
  author?: User;
  likes: number;
  views: number;
  attachments: Attachment[];
}

export type AuthStatus = 'authenticated' | 'unauthenticated' | 'loading';