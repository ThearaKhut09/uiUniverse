import type { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'admin',
    email: 'admin@uiharbor.com',
    fullName: 'Admin User',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-01-01',
    isActive: true
  },
  {
    id: 'user-2',
    username: 'johndoe',
    email: 'john@example.com',
    fullName: 'John Doe',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-02-15',
    isActive: true
  },
  {
    id: 'user-3',
    username: 'janedoe',
    email: 'jane@example.com',
    fullName: 'Jane Doe',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-02-20',
    isActive: true
  },
  {
    id: 'user-4',
    username: 'bobsmith',
    email: 'bob@example.com',
    fullName: 'Bob Smith',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-03-01',
    isActive: true
  },
  {
    id: 'user-5',
    username: 'alicechen',
    email: 'alice@example.com',
    fullName: 'Alice Chen',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-03-10',
    isActive: false
  },
  {
    id: 'user-6',
    username: 'mikejohnson',
    email: 'mike@example.com',
    fullName: 'Mike Johnson',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-03-12',
    isActive: true
  },
  {
    id: 'user-7',
    username: 'sarahwilson',
    email: 'sarah@example.com',
    fullName: 'Sarah Wilson',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-03-15',
    isActive: true
  },
  {
    id: 'user-8',
    username: 'davidlee',
    email: 'david@example.com',
    fullName: 'David Lee',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face',
    createdAt: '2024-03-18',
    isActive: true
  }
];
