import { memo } from 'react';

interface TransportProps {
  isPlaying: boolean;
  tempo: number;
  steps: number;
  onTogglePlay: () => void;
  onStop: () => void;
  onTempoChange: (tempo: number) => void;
  onStepsChange: (steps: number) => void;
  onSave: () => void;
  onOpen: () => void;
  onNew: () => void;
}

export const Transport = memo(function Transport({
  isPlaying,
  tempo,
  steps,
  onTogglePlay,
  onStop,
  onTempoChange,
  onStepsChange,
  onSave,
  onOpen,
  onNew,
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

      {/* New, Open, and Save buttons */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={onNew}
          style={{
            padding: '8px 20px',
            backgroundColor: '#0f3460',
            border: '1px solid #1a1a2e',
            borderRadius: '4px',
            color: '#eee',
            fontSize: '14px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'background-color 0.2s, transform 0.1s, box-shadow 0.2s',
            boxShadow: 'none',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f39c12';
            e.currentTarget.style.boxShadow = '0 0 12px #f39c12';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0f3460';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          aria-label="New song"
          title="Create a new song"
        >
          ✨ New
        </button>
        <button
          onClick={onOpen}
          style={{
            padding: '8px 20px',
            backgroundColor: '#0f3460',
            border: '1px solid #1a1a2e',
            borderRadius: '4px',
            color: '#eee',
            fontSize: '14px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'background-color 0.2s, transform 0.1s, box-shadow 0.2s',
            boxShadow: 'none',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#4ecca3';
            e.currentTarget.style.boxShadow = '0 0 12px #4ecca3';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0f3460';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          aria-label="Open song"
          title="Open JSON file"
        >
          📂 Open
        </button>
        <button
          onClick={onSave}
          style={{
            padding: '8px 20px',
            backgroundColor: '#0f3460',
            border: '1px solid #1a1a2e',
            borderRadius: '4px',
            color: '#eee',
            fontSize: '14px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'background-color 0.2s, transform 0.1s, box-shadow 0.2s',
            boxShadow: 'none',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#e94560';
            e.currentTarget.style.boxShadow = '0 0 12px #e94560';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0f3460';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          aria-label="Save song"
          title="Save song as JSON"
        >
          💾 Save
        </button>
      </div>

      {/* App title centered */}
      <div
        style={{
          flex: '1 1 auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '20px',
            fontWeight: 700,
            color: '#fff',
            fontFamily: 'inherit',
          }}
        >
          Biittilabra
        </h1>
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
