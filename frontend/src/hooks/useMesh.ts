import { useState, useEffect } from 'react';

export interface User {
  id: number;
  name: string;
  block: string;
  room: string;
  trustScore: number;
  lat?: number;
  lng?: number;
}

export interface Item {
  id: number;
  name: string;
  category: string;
  description: string;
  owner: User;
  status: string;
  isPublic: boolean;
  trustRequired: number;
  priceType: string;
  priceRate: number;
  distance?: number; // Calculated on client
}

const API_BASE = 'http://192.168.137.123:8080/api';

// Helper to calculate distance in meters (Haversine formula)
function getDistanceFromLatLonInM(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3; // Radius of the earth in m
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180; 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; 
  return Math.round(d);
}

export function useMesh() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCatalog = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('mesh_token');
      const userStr = localStorage.getItem('mesh_user');
      
      const res = await fetch(`${API_BASE}/items/catalog`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (res.ok) {
        let data: Item[] = await res.json();
        
        // If user has geolocation, calculate distance!
        if (userStr) {
          const user = JSON.parse(userStr);
          if (user.lat && user.lng) {
            data = data.map(item => ({
              ...item,
              distance: item.owner.lat && item.owner.lng ? getDistanceFromLatLonInM(user.lat, user.lng, item.owner.lat, item.owner.lng) : undefined
            }));
          }
        }
        setItems(data);
      }
    } catch (err) {
      console.error("Failed to fetch catalog", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  return { items, loading, refetch: fetchCatalog };
}
