import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Map' },
  { to: '/stages', label: 'Stages' },
  { to: '/share', label: 'Share' },
  { to: '/routes', label: 'Routes' },
];

export default function BottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: 'absolute',
        inset: 'auto 0 0',
        zIndex: 1000,
        height: 72,
        display: 'grid',
        gridTemplateColumns: `repeat(${links.length}, 1fr)`,
        background: '#111C30',
        borderTop: '1px solid #26334A',
      }}
    >
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          style={({ isActive }) => ({
            display: 'grid',
            placeItems: 'center',
            color: isActive ? '#FFC72C' : '#A7B2C7',
            fontSize: 14,
            fontWeight: 600,
            textDecoration: 'none',
          })}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
