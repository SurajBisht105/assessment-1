export interface Property {
  id?: number;
  name: string;
  type: 'Plot' | 'Shed' | 'Store';
  price: number;
  location: string;
  description: string;
  image?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export type PropertyType = 'All' | 'Plot' | 'Shed' | 'Store';