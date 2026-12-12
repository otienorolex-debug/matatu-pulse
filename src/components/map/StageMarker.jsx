import { CircleMarker, Tooltip } from 'react-leaflet';

export default function StageMarker({ stage, onSelect }) {
  return (
    <CircleMarker
      center={stage.position}
      radius={8}
      pathOptions={{ color: '#0E1628', weight: 3, fillColor: '#F3F6FC', fillOpacity: 1 }}
      eventHandlers={{ click: () => onSelect?.(stage) }}
    >
      <Tooltip direction="top" offset={[0, -8]}>{stage.name}</Tooltip>
    </CircleMarker>
  );
}