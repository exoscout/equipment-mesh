import { useState, useEffect } from 'react';
import type { Item } from './useMesh';

export interface Transfer {
  id: number;
  transferId: string;
  item: Item;
  itemName: string;
  borrowerName?: string;
  borrowerRoom?: string;
  ownerName?: string;
  ownerBlock?: string;
  timestamp: string;
  status: string;
  returnDate: string;
}

const API_BASE = 'http://192.168.137.123:8080/api';

export function useUserMesh(userId: number) {
  const [inventory, setInventory] = useState<Item[]>([]);
  const [lentOut, setLentOut] = useState<Transfer[]>([]);
  const [borrowed, setBorrowed] = useState<Transfer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('mesh_token');
      const headers = { 'Authorization': `Bearer ${token}` };

      // Fetch Inventory
      const invRes = await fetch(`${API_BASE}/items/user/${userId}`, { headers });
      if (invRes.ok) setInventory(await invRes.json());

      // Fetch Lent Out
      const lentRes = await fetch(`${API_BASE}/transfers/lent/${userId}`, { headers });
      if (lentRes.ok) setLentOut(await lentRes.json());

      // Fetch Borrowed
      const borrowRes = await fetch(`${API_BASE}/transfers/borrowed/${userId}`, { headers });
      if (borrowRes.ok) setBorrowed(await borrowRes.json());

    } catch (err) {
      console.error("Failed to fetch user data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchUserData();
  }, [userId]);

  return { inventory, lentOut, borrowed, loading, refetch: fetchUserData };
}
