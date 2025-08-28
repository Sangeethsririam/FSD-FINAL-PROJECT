import React from 'react';
import '../styles/FilterButtons.css';

const FilterButtons = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="filter-buttons">
      {categories.map(cat => (
        <button 
          key={cat} 
          className={cat === selectedCategory ? 'active' : ''}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
