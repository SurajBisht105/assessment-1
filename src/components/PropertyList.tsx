import React from 'react';
import { Property } from '../types/property';
import { PropertyCard } from './PropertyCard';

interface PropertyListProps {
  properties: Property[];
  onView: (property: Property) => void;
}

export const PropertyList: React.FC<PropertyListProps> = ({ properties, onView }) => {
  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No properties found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onView={onView}
        />
      ))}
    </div>
  );
};