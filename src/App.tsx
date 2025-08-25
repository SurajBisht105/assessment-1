import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { FilterBar } from './components/FilterBar';
import { PropertyList } from './components/PropertyList';
import { AddPropertyForm } from './components/AddPropertyForm';
import { PropertyDetailsModal } from './components/PropertyDetailsModal';
import { Property, PropertyType } from './types/property';
import { api } from './services/api';

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [selectedType, setSelectedType] = useState<PropertyType>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch properties on mount
  useEffect(() => {
    fetchProperties();
  }, []);

  // Filter properties when filters change
  useEffect(() => {
    let filtered = properties;

    // Filter by type
    if (selectedType !== 'All') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProperties(filtered);
  }, [properties, selectedType, searchTerm]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const data = await api.getProperties();
      setProperties(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch properties. Please make sure the server is running.');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProperty = async (propertyData: Omit<Property, 'id'>) => {
    try {
      await api.createProperty(propertyData);
      await fetchProperties(); // Refresh the list
      setShowAddForm(false);
    } catch (err) {
      console.error('Error adding property:', err);
      alert('Failed to add property. Please try again.');
    }
  };

  return (
    <Layout onAddProperty={() => setShowAddForm(true)}>
      <FilterBar
        selectedType={selectedType}
        searchTerm={searchTerm}
        onTypeChange={setSelectedType}
        onSearchChange={setSearchTerm}
      />

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading properties...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500">{error}</p>
          <button
            onClick={fetchProperties}
            className="mt-4 text-blue-600 hover:text-blue-700"
          >
            Try Again
          </button>
        </div>
      ) : (
        <PropertyList
          properties={filteredProperties}
          onView={setSelectedProperty}
        />
      )}

      {showAddForm && (
        <AddPropertyForm
          onSubmit={handleAddProperty}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {selectedProperty && (
        <PropertyDetailsModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </Layout>
  );
}

export default App;