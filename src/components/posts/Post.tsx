import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal, BadgeCheck, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Post as PostType } from '../../types';
import { likePost } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import Comments from '../comments/Comments';

interface PostProps {
  post: PostType;
  onPostUpdate: (updatedPost: PostType) => void;
}

const Post: React.FC<PostProps> = ({ post, onPostUpdate }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async () => {
    if (isLiking) return;
    
    setIsLiking(true);
    try {
      await likePost(post.id);
      const updatedPost = {
        ...post,
        isLiked: !post.isLiked,
        likes: post.likes + (post.isLiked ? -1 : 1)
      };
      onPostUpdate(updatedPost);
    } catch (error) {
      console.error('Error liking post:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleCommentsUpdate = (comments: any[]) => {
    const updatedPost = { ...post, comments };
    onPostUpdate(updatedPost);
  };

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
      {/* Post Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={post.avatar}
              alt={post.username}
              className="h-12 w-12 rounded-full object-cover border-2 border-gray-100"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-gray-900">{post.username}</h3>
                {post.verified && <BadgeCheck className="h-5 w-5 text-blue-500" />}
              </div>
              <p className="text-sm text-gray-500">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreHorizontal className="h-5 w-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-6 pb-4">
        <p className="text-gray-900 text-lg leading-relaxed">{post.content}</p>
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="px-6 pb-4">
          <img
            src={post.image}
            alt="Post content"
            className="w-full rounded-lg object-cover max-h-96"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="px-6 py-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button
              onClick={handleLike}
              disabled={isLiking}
              className={`flex items-center space-x-2 transition-colors ${
                post.isLiked
                  ? 'text-red-500 hover:text-red-600'
                  : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <Heart className={`h-6 w-6 ${post.isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{post.likes}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
            >
              <MessageCircle className="h-6 w-6" />
              <span className="text-sm font-medium">{post.comments.length}</span>
            </button>

            <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
              <Share className="h-6 w-6" />
              <span className="text-sm font-medium">{post.shares}</span>
            </button>
          </div>

          <button className="text-gray-500 hover:text-yellow-500 transition-colors">
            <Bookmark className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-100">
          <Comments
            postId={post.id}
            comments={post.comments}
            onCommentsUpdate={handleCommentsUpdate}
          />
        </div>
      )}
    </article>
  );
};

export default Post;