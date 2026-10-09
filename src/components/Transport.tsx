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
          <select
            value={tempo}
            onChange={(e) => onTempoChange(parseInt(e.target.value))}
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
            <option value={60}>60</option>
            <option value={70}>70</option>
            <option value={80}>80</option>
            <option value={90}>90</option>
            <option value={100}>100</option>
            <option value={110}>110</option>
            <option value={120}>120</option>
            <option value={128}>128</option>
            <option value={130}>130</option>
            <option value={140}>140</option>
            <option value={150}>150</option>
            <option value={160}>160</option>
            <option value={170}>170</option>
            <option value={180}>180</option>
            <option value={200}>200</option>
            <option value={240}>240</option>
          </select>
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