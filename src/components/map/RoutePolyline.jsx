import { Polyline } from 'react-leaflet';

export default function RoutePolyline({ route, selected }) {
  return (
    <Polyline
      positions={route.path}
      pathOptions={{
        color: route.color,
        weight: selected ? 6 : 3,
        opacity: selected ? 1 : 0.35,
        lineCap: 'round',
      }}
    />
  );
}