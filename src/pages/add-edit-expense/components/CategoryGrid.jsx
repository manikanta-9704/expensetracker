import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryGrid = ({ selectedCategory, onCategorySelect, className = '' }) => {
  const categories = [
    { id: 'food', name: 'Food & Dining', icon: 'Utensils', color: 'bg-orange-100 text-orange-600' },
    { id: 'transport', name: 'Transportation', icon: 'Car', color: 'bg-blue-100 text-blue-600' },
    { id: 'entertainment', name: 'Entertainment', icon: 'Film', color: 'bg-purple-100 text-purple-600' },
    { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag', color: 'bg-pink-100 text-pink-600' },
    { id: 'healthcare', name: 'Healthcare', icon: 'Heart', color: 'bg-red-100 text-red-600' },
    { id: 'utilities', name: 'Utilities', icon: 'Zap', color: 'bg-yellow-100 text-yellow-600' },
    { id: 'education', name: 'Education', icon: 'BookOpen', color: 'bg-green-100 text-green-600' },
    { id: 'travel', name: 'Travel', icon: 'Plane', color: 'bg-indigo-100 text-indigo-600' },
    { id: 'business', name: 'Business', icon: 'Briefcase', color: 'bg-gray-100 text-gray-600' },
    { id: 'other', name: 'Other', icon: 'MoreHorizontal', color: 'bg-slate-100 text-slate-600' }
  ];

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 ${className}`}>
      {categories?.map((category) => (
        <button
          key={category?.id}
          type="button"
          onClick={() => onCategorySelect(category?.id)}
          className={`p-4 rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
            selectedCategory === category?.id
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
        >
          <div className={`w-12 h-12 rounded-full ${category?.color} flex items-center justify-center mx-auto mb-2`}>
            <Icon name={category?.icon} size={20} />
          </div>
          <p className="text-xs font-medium text-center text-foreground">
            {category?.name}
          </p>
        </button>
      ))}
    </div>
  );
};

export default CategoryGrid;