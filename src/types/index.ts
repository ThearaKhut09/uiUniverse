export interface UIComponent {
  id: string;
  name: string;
  category: string;
  description?: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
  };
  preview: string;
  html: string;
  css: string;
  js?: string;
  likes: number;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface FilterState {
  category: string;
  search: string;
  tags: string[];
}

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  isActive?: boolean;
}
