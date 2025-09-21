import React from 'react';
import { Plus } from 'lucide-react';
import { Story } from '../../types';

const mockStories: Story[] = [
  {
    id: '1',
    userId: '1',
    username: 'Your Story',
    avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    image: '',
    createdAt: new Date().toISOString(),
    viewed: false
  },
  {
    id: '2',
    userId: '2',
    username: 'sarah_jones',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    image: 'https://images.pexels.com/photos/1566909/pexels-photo-1566909.jpeg?auto=compress&cs=tinysrgb&w=300&h=500&fit=crop',
    createdAt: '2024-01-20T10:00:00Z',
    viewed: false
  },
  {
    id: '3',
    userId: '3',
    username: 'mike_dev',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    image: 'https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&w=300&h=500&fit=crop',
    createdAt: '2024-01-20T08:30:00Z',
    viewed: true
  }
];

const Stories: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Stories</h2>
      
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {mockStories.map((story) => (
          <div key={story.id} className="flex-shrink-0 text-center cursor-pointer group">
            <div className={`relative w-16 h-16 rounded-full p-1 ${
              story.id === '1' 
                ? 'bg-gradient-to-tr from-gray-300 to-gray-400' 
                : story.viewed 
                  ? 'bg-gray-300' 
                  : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'
            }`}>
              <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5">
                {story.id === '1' ? (
                  <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center">
                    <Plus className="w-6 h-6 text-gray-600" />
                  </div>
                ) : (
                  <img
                    src={story.avatar}
                    alt={story.username}
                    className="w-full h-full rounded-full object-cover"
                  />
                )}
              </div>
            </div>
            
            <p className="mt-2 text-xs text-gray-600 truncate max-w-[64px] group-hover:text-blue-600 transition-colors">
              {story.username}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;