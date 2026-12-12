import { useEffect, useState } from 'react';
import { subscribeToVehicles } from '../api';

export function useVehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => subscribeToVehicles(setVehicles), []);

  return vehicles;
}