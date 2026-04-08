import React from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating, maxRating = 5, onRatingChange, readOnly = false }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(maxRating)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;
        return (
          <span
            key={index}
            className={`text-xl ${readOnly ? '' : 'cursor-pointer transition-transform hover:scale-110'}`}
            onClick={() => !readOnly && onRatingChange(starValue)}
          >
            {isFilled ? (
              <FaStar className="text-yellow-400" />
            ) : (
              <FaRegStar className="text-gray-300 dark:text-gray-600" />
            )}
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;
