import { User, Post, Comment, LoginCredentials, SignupCredentials } from '../types';
import { generateToken } from './auth';

// Mock database
const mockUsers: User[] = [
  {
    id: '1',
    username: 'taharoshaan',
    email: 'taha@connectify.com',
    avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    bio: 'Digital creator and tech enthusiast 🚀',
    verified: true,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    username: 'sarah_jones',
    email: 'sarah@example.com',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    bio: 'Travel blogger & photographer 📸',
    verified: false,
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: '3',
    username: 'mike_dev',
    email: 'mike@example.com',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    bio: 'Full-stack developer 💻',
    verified: true,
    createdAt: '2024-01-08T10:00:00Z'
  }
];

const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    username: 'taharoshaan',
    avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Just launched my new project on Connectify! The future of social networking is here 🚀 #Innovation #TechLife',
    image: 'https://images.pexels.com/photos/1181216/pexels-photo-1181216.jpeg?auto=compress&cs=tinysrgb&w=600',
    likes: 128,
    comments: [],
    shares: 24,
    createdAt: '2024-01-20T14:30:00Z',
    isLiked: false,
    verified: true
  },
  {
    id: '2',
    userId: '2',
    username: 'sarah_jones',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Amazing sunset from my latest adventure in Santorini! Sometimes you need to disconnect to reconnect ✨',
    image: 'https://images.pexels.com/photos/1566909/pexels-photo-1566909.jpeg?auto=compress&cs=tinysrgb&w=600',
    likes: 342,
    comments: [],
    shares: 67,
    createdAt: '2024-01-20T12:15:00Z',
    isLiked: true,
    verified: false
  },
  {
    id: '3',
    userId: '3',
    username: 'mike_dev',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Coffee, code, repeat ☕ Working on an exciting new feature for our platform. Can\'t wait to share it with you all!',
    likes: 89,
    comments: [],
    shares: 12,
    createdAt: '2024-01-20T09:45:00Z',
    isLiked: false,
    verified: true
  }
];

let mockComments: Comment[] = [
  {
    id: '1',
    postId: '1',
    userId: '2',
    username: 'sarah_jones',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'This looks incredible! Can\'t wait to try it out 🔥',
    createdAt: '2024-01-20T15:00:00Z',
    likes: 12,
    isLiked: false
  },
  {
    id: '2',
    postId: '2',
    userId: '3',
    username: 'mike_dev',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    content: 'Absolutely stunning! Greece is definitely on my travel list now 🏛️',
    createdAt: '2024-01-20T13:30:00Z',
    likes: 8,
    isLiked: true
  }
];

// Update posts with comments
mockPosts.forEach(post => {
  post.comments = mockComments.filter(comment => comment.postId === post.id);
});

export const login = async (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = mockUsers.find(u => u.email === credentials.email);
  
  if (!user || credentials.password !== 'password123') {
    throw new Error('Invalid email or password');
  }
  
  const token = generateToken(user);
  
  return { user, token };
};

export const signup = async (credentials: SignupCredentials): Promise<{ user: User; token: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (mockUsers.some(u => u.email === credentials.email)) {
    throw new Error('Email already exists');
  }
  
  if (mockUsers.some(u => u.username === credentials.username)) {
    throw new Error('Username already taken');
  }
  
  if (credentials.password !== credentials.confirmPassword) {
    throw new Error('Passwords do not match');
  }
  
  const newUser: User = {
    id: String(mockUsers.length + 1),
    username: credentials.username,
    email: credentials.email,
    avatar: `https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop`,
    bio: 'New to Connectify! 👋',
    verified: false,
    createdAt: new Date().toISOString()
  };
  
  mockUsers.push(newUser);
  const token = generateToken(newUser);
  
  return { user: newUser, token };
};

export const getPosts = async (): Promise<Post[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockPosts.map(post => ({
    ...post,
    comments: mockComments.filter(comment => comment.postId === post.id)
  }));
};

export const addComment = async (postId: string, content: string, userId: string): Promise<Comment> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const user = mockUsers.find(u => u.id === userId);
  if (!user) throw new Error('User not found');
  
  const newComment: Comment = {
    id: String(mockComments.length + 1),
    postId,
    userId,
    username: user.username,
    avatar: user.avatar,
    content,
    createdAt: new Date().toISOString(),
    likes: 0,
    isLiked: false
  };
  
  mockComments.push(newComment);
  return newComment;
};

export const deleteComment = async (commentId: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const index = mockComments.findIndex(c => c.id === commentId);
  if (index > -1) {
    mockComments.splice(index, 1);
  }
};

export const editComment = async (commentId: string, content: string): Promise<Comment> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const comment = mockComments.find(c => c.id === commentId);
  if (!comment) throw new Error('Comment not found');
  
  comment.content = content;
  return comment;
};

export const likePost = async (postId: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const post = mockPosts.find(p => p.id === postId);
  if (post) {
    post.isLiked = !post.isLiked;
    post.likes += post.isLiked ? 1 : -1;
  }
};