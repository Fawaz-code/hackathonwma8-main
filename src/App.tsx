import React, { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import AuthPage from './components/auth/AuthPage';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import RightSidebar from './components/layout/RightSidebar';
import Feed from './components/feed/Feed';
import { Loader2 } from 'lucide-react';

function App() {
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('feed');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
            Connectify
          </h1>
          <p className="text-gray-600 mt-2">Loading your experience...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const renderMainContent = () => {
    switch (activeTab) {
      case 'feed':
        return <Feed />;
      case 'explore':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Explore</h2>
            <p className="text-gray-600">Discover new content and trending topics</p>
          </div>
        );
      case 'trending':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Trending</h2>
            <p className="text-gray-600">See what's trending on Connectify</p>
          </div>
        );
      case 'communities':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Communities</h2>
            <p className="text-gray-600">Join communities and connect with like-minded people</p>
          </div>
        );
      case 'bookmarks':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Bookmarks</h2>
            <p className="text-gray-600">Your saved posts and content</p>
          </div>
        );
      case 'settings':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Settings</h2>
            <p className="text-gray-600">Manage your account and preferences</p>
          </div>
        );
      default:
        return <Feed />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="flex-1 min-h-screen p-6">
          {renderMainContent()}
        </main>
        
        <div className="hidden xl:block">
          <div className="sticky top-20 p-6">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;