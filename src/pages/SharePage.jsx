import { getRoutes } from '../api';
import { useApp } from '../context/appContext';

export default function SharePage() {
  const routes = getRoutes();
  const {
    isSharing,
    setIsSharing,
    sharingRouteId,
    setSharingRouteId,
  } = useApp();

  return (
    <section style={pageStyle}>
      <h1>Share your route</h1>
      <p>Choose your route before changing the sharing status.</p>
      <label htmlFor="sharing-route">Route</label>
      <select
        id="sharing-route"
        value={sharingRouteId ?? ''}
        onChange={(event) => setSharingRouteId(event.target.value || null)}
        style={selectStyle}
      >
        <option value="">Select a route</option>
        {routes.map((route) => (
          <option key={route.id} value={route.id}>
            {route.id} · {route.name}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={!sharingRouteId}
        aria-pressed={isSharing}
        onClick={() => setIsSharing((sharing) => !sharing)}
        style={{
          ...buttonStyle,
          opacity: sharingRouteId ? 1 : 0.5,
          cursor: sharingRouteId ? 'pointer' : 'not-allowed',
        }}
      >
        {isSharing ? 'Stop sharing' : 'Start sharing'}
      </button>
      <p role="status">
        {isSharing
          ? `Sharing status is on for route ${sharingRouteId}.`
          : 'Sharing status is off.'}
      </p>
      <p>Demo only: this screen does not transmit your location.</p>
    </section>
  );
}

const pageStyle = {
  height: '100%',
  overflowY: 'auto',
  padding: 24,
  background: '#0E1628',
};

const selectStyle = {
  display: 'block',
  width: '100%',
  marginTop: 8,
  padding: 14,
  border: '1px solid #26334A',
  borderRadius: 10,
  background: '#111C30',
  color: '#F3F6FC',
};

const buttonStyle = {
  width: '100%',
  margin: '16px 0',
  padding: 14,
  border: 0,
  borderRadius: 10,
  background: '#FFC72C',
  color: '#0E1628',
  fontWeight: 700,
};