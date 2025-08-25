import React from 'react';
import { Property } from '../types/property';

interface PropertyCardProps {
  property: Property;
  onView: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onView }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {property.type}: {property.name}
      </h3>
      <p className="text-gray-700 text-sm mb-4 overflow-hidden" style={{
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden'
}}>
  {property.description}
</p>
      <button
        onClick={() => onView(property)}
        className="w-full bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200 transition-colors"
      >
        View
      </button>
    </div>
  );
};