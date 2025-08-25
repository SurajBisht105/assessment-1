import React from 'react';
import { Property } from '../types/property';

interface PropertyDetailsModalProps {
  property: Property;
  onClose: () => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({ property, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">View Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        {property.image && (
          <div className="mb-4">
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        )}
        
        <div className="space-y-3">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              {property.name}
            </h3>
            <p className="text-lg text-gray-600">{property.type}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-gray-600">📍 {property.location}</span>
            <span className="text-2xl font-bold text-blue-600">
              ${property.price.toLocaleString()}
            </span>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
            <p className="text-gray-700">{property.description}</p>
          </div>
          
          {property.coordinates && (
            <div className="mt-4">
              <h4 className="font-semibold text-gray-900 mb-2">Location Map</h4>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <p className="text-gray-600">
                  Map Preview (Lat: {property.coordinates.lat}, Lng: {property.coordinates.lng})
                </p>
              </div>
            </div>
          )}
        </div>
        
        <button
          onClick={onClose}
          className="mt-6 w-full bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};