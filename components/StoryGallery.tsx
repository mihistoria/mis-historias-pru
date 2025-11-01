
import React from 'react';
import { Story } from '../types';
import StoryCard from './StoryCard';

interface StoryGalleryProps {
  stories: Story[];
  onStoryClick: (story: Story) => void;
}

const StoryGallery: React.FC<StoryGalleryProps> = ({ stories, onStoryClick }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {stories.map(story => (
        <StoryCard key={story.id} story={story} onClick={() => onStoryClick(story)} />
      ))}
    </div>
  );
};

export default StoryGallery;