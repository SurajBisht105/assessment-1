import React from 'react';
import { PropertyType } from '../types/property';

interface FilterBarProps {
  selectedType: PropertyType;
  searchTerm: string;
  onTypeChange: (type: PropertyType) => void;
  onSearchChange: (search: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedType,
  searchTerm,
  onTypeChange,
  onSearchChange
}) => {
  return (
    <div className="mb-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Property Listings</h2>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center gap-2">
          <label className="text-gray-700">Filter by Type:</label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value as PropertyType)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Types</option>
            <option value="Plot">Plot</option>
            <option value="Shed">Shed</option>
            <option value="Store">Store</option>
          </select>
        </div>
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by name or location..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};