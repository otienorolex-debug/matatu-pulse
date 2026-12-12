import { getStages } from '../api';
import { useApp } from '../context/appContext';

export default function StagePage() {
  const stages = getStages();
  const { selectedStage, setSelectedStage } = useApp();

  return (
    <section style={pageStyle}>
      <h1>Matatu stages</h1>
      <p>Select a stage to view it on the map.</p>
      {stages.map((stage) => {
        const isSelected = selectedStage?.id === stage.id;
        return (
          <button
            key={stage.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => setSelectedStage(stage)}
            style={{
              display: 'block',
              width: '100%',
              margin: '12px 0',
              padding: 16,
              border: `1px solid ${isSelected ? '#FFC72C' : '#26334A'}`,
              borderRadius: 12,
              background: '#111C30',
              color: '#F3F6FC',
              textAlign: 'left',
              cursor: 'pointer',
            }}
          >
            {stage.name}
          </button>
        );
      })}
    </section>
  );
}

const pageStyle = {
  height: '100%',
  overflowY: 'auto',
  padding: 24,
  background: '#0E1628',
};