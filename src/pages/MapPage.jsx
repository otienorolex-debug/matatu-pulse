import LiveMap from '../components/map/LiveMap';
import { useVehicles } from '../hooks/useVehicles';
import { getRoutes, getStages } from '../api';
import { useApp } from '../context/appContext';

export default function MapPage() {
  const vehicles = useVehicles();
  const { selectedRouteId, setSelectedStage } = useApp();
  const routes = getRoutes();
  const stages = getStages();

  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <LiveMap
        routes={routes}
        stages={stages}
        vehicles={vehicles}
        selectedRouteId={selectedRouteId}
        onSelectStage={setSelectedStage}
      />
    </div>
  );
}