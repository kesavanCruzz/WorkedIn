import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, size = 'sm' }) => {
  const maxStars = 5;
  const roundedRating = Math.round(rating || 0);

  // Set size class
  const sizeClass = size === 'lg' ? 'h-6 w-6' : size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <div className="flex items-center space-x-0.5">
      {Array.from({ length: maxStars }).map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= roundedRating;

        return (
          <Star
            key={index}
            className={`${sizeClass} ${
              isFilled ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-100'
            }`}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
