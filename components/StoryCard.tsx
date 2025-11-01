import React from 'react';
import { motion } from 'framer-motion';
import { Story } from '../types';

interface StoryCardProps {
  story: Story;
  onClick: () => void;
}

const categoryColors = {
  Familia: 'bg-[#FF6B6B] text-white',
  Biblia: 'bg-[#4ECDC4] text-white',
  Mensaje: 'bg-[#FFD166] text-[#4A4A4A]',
};

const StoryCard: React.FC<StoryCardProps> = ({ story, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-3xl shadow-lg overflow-hidden group"
      whileHover={{ y: -8, rotate: 1, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="relative">
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div
          className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-bold shadow-sm ${categoryColors[story.category]}`}
        >
          {story.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#4A4A4A] truncate" title={story.title}>{story.title}</h3>
        <p className="text-[#7D7D7D] mt-2 text-sm line-clamp-3 h-[60px]">
          {story.description}
        </p>
      </div>
    </motion.div>
  );
};

export default StoryCard;
