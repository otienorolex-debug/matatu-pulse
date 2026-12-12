import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import RoutePolyline from './RoutePolyline';
import StageMarker from './StageMarker';
import MatatuMarker from './MatatuMarker';

export default function LiveMap({
  routes,
  stages,
  vehicles,
  selectedRouteId,
  onSelectStage,
  onSelectVehicle,
}) {
  const visibleVehicles = selectedRouteId
    ? vehicles.filter((v) => v.routeId === selectedRouteId)
    : vehicles;

  return (
    <MapContainer
      center={[-1.2864, 36.8226]}
      zoom={14}
      zoomControl={false}
      style={{ position: 'absolute', inset: 0 }}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution="&copy; OpenStreetMap contributors &copy; CARTO"
      />

      {routes.map((route) => (
        <RoutePolyline
          key={route.id}
          route={route}
          selected={!selectedRouteId || selectedRouteId === route.id}
        />
      ))}

      {stages.map((stage) => (
        <StageMarker key={stage.id} stage={stage} onSelect={onSelectStage} />
      ))}

      {visibleVehicles.map((vehicle) => {
        const route = routes.find((item) => item.id === vehicle.routeId);
        if (!route) return null;

        return (
          <MatatuMarker
            key={vehicle.id}
            vehicle={vehicle}
            route={route}
            onSelect={onSelectVehicle}
          />
        );
      })}
    </MapContainer>
  );
}