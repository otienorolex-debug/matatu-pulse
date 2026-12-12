import L from 'leaflet';
import { useEffect, useState } from 'react';
import { Marker } from 'react-leaflet';

function makeIcon(routeId, color, stale) {
  return L.divIcon({
    className: 'matatu-icon',
    iconSize: [40, 24],
    iconAnchor: [20, 12],
    html: `<div style="
      width:40px;height:24px;border-radius:8px;
      background:${color};color:#0B1220;
      border:3px solid #0E1628;box-sizing:border-box;
      display:flex;align-items:center;justify-content:center;
      font:700 14px 'Space Grotesk',sans-serif;
      opacity:${stale ? 0.4 : 1};">${routeId}</div>`,
  });
}

export default function MatatuMarker({ vehicle, route, onSelect }) {
  const [stale, setStale] = useState(false);

  useEffect(() => {
    const updateStaleStatus = () => {
      setStale(Date.now() - vehicle.updatedAt > 30000);
    };

    updateStaleStatus();
    const timer = setInterval(updateStaleStatus, 5000);
    return () => clearInterval(timer);
  }, [vehicle.updatedAt]);

  return (
    <Marker
      position={vehicle.position}
      icon={makeIcon(route.id, route.color, stale)}
      eventHandlers={{ click: () => onSelect?.(vehicle) }}
    />
  );
}