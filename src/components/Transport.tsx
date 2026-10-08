import { memo } from 'react';

interface TransportProps {
  isPlaying: boolean;
  tempo: number;
  steps: number;
  onTogglePlay: () => void;
  onStop: () => void;
  onTempoChange: (tempo: number) => void;
  onStepsChange: (steps: number) => void;
}

export const Transport = memo(function Transport({
  isPlaying,
  tempo,
  steps,
  onTogglePlay,
  onStop,
  onTempoChange,
  onStepsChange,
}: TransportProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        padding: '16px 24px',
        backgroundColor: '#16213e',
        borderBottom: '1px solid #0f3460',
        flexWrap: 'wrap',
      }}
    >
      {/* Play/Stop buttons */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={onTogglePlay}
          disabled={isPlaying}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: isPlaying ? '#2a2a4a' : '#e94560',
            color: '#fff',
            cursor: isPlaying ? 'not-allowed' : 'pointer',
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            boxShadow: isPlaying ? 'none' : '0 0 16px #e94560',
            opacity: isPlaying ? 0.6 : 1,
          }}
          aria-label={isPlaying ? 'Playing...' : 'Play'}
        >
          ▶
        </button>
        <button
          onClick={onStop}
          disabled={!isPlaying}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: !isPlaying ? '#2a2a4a' : '#0f3460',
            color: !isPlaying ? '#666' : '#fff',
            cursor: !isPlaying ? 'not-allowed' : 'pointer',
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            boxShadow: !isPlaying ? 'none' : '0 0 16px #e94560',
            opacity: !isPlaying ? 0.6 : 1,
          }}
          aria-label={!isPlaying ? 'Stopped' : 'Stop'}
        >
          ⏹
        </button>
      </div>

      {/* Tempo control */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#aaa' }}>
        <label style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
          Tempo:
          <input
            type="number"
            value={tempo}
            onChange={(e) => onTempoChange(parseInt(e.target.value) || 120)}
            min="60"
            max="240"
            style={{
              width: '70px',
              marginLeft: '8px',
              padding: '6px 8px',
              backgroundColor: '#0f3460',
              border: '1px solid #1a1a2e',
              borderRadius: '4px',
              color: '#eee',
              fontSize: '14px',
              fontFamily: 'inherit',
              outline: 'none',
              textAlign: 'center',
            }}
          />
          BPM
        </label>
      </div>

      {/* Steps control */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#aaa' }}>
        <label style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
          Steps:
          <select
            value={steps}
            onChange={(e) => onStepsChange(parseInt(e.target.value))}
            style={{
              marginLeft: '8px',
              padding: '6px 8px',
              backgroundColor: '#0f3460',
              border: '1px solid #1a1a2e',
              borderRadius: '4px',
              color: '#eee',
              fontSize: '14px',
              fontFamily: 'inherit',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            <option value={8}>8</option>
            <option value={16}>16</option>
            <option value={32}>32</option>
          </select>
        </label>
      </div>
    </div>
  );
});