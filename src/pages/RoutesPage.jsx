import { getRoutes } from '../api';
import { useApp } from '../context/appContext';

export default function RoutesPage() {
  const routes = getRoutes();
  const { selectedRouteId, setSelectedRouteId } = useApp();

  return (
    <section style={pageStyle}>
      <h1>Matatu routes</h1>
      <p>Choose a route to highlight it on the map.</p>
      <button
        type="button"
        aria-pressed={selectedRouteId === null}
        onClick={() => setSelectedRouteId(null)}
        style={buttonStyle(selectedRouteId === null)}
      >
        All routes
      </button>
      {routes.map((route) => (
        <button
          key={route.id}
          type="button"
          aria-pressed={selectedRouteId === route.id}
          onClick={() => setSelectedRouteId(route.id)}
          style={buttonStyle(selectedRouteId === route.id)}
        >
          <span
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: 10,
              height: 10,
              marginRight: 10,
              borderRadius: '50%',
              background: route.color,
            }}
          />
          Route {route.id} · {route.name}
        </button>
      ))}
    </section>
  );
}

const pageStyle = {
  height: '100%',
  overflowY: 'auto',
  padding: 24,
  background: '#0E1628',
};

function buttonStyle(selected) {
  return {
    display: 'block',
    width: '100%',
    margin: '12px 0',
    padding: 16,
    border: `1px solid ${selected ? '#FFC72C' : '#26334A'}`,
    borderRadius: 12,
    background: '#111C30',
    color: '#F3F6FC',
    textAlign: 'left',
    cursor: 'pointer',
  };
}