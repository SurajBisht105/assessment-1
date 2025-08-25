import axios from 'axios';
import { Property } from '../types/property';

const API_BASE_URL = 'http://localhost:3001';

export const api = {
  getProperties: async (): Promise<Property[]> => {
    const response = await axios.get(`${API_BASE_URL}/properties`);
    return response.data;
  },

  createProperty: async (property: Omit<Property, 'id'>): Promise<Property> => {
    const response = await axios.post(`${API_BASE_URL}/properties`, property);
    return response.data;
  }
};