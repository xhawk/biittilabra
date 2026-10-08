import { memo, useState } from 'react';
import { AVAILABLE_SOUNDS } from '../types';

interface AddTrackProps {
  onAddTrack: (soundId: string, soundName: string, variant: 'hi' | 'lo') => void;
}

export const AddTrack = memo(function AddTrack({ onAddTrack }: AddTrackProps) {
  const [selectedSound, setSelectedSound] = useState(AVAILABLE_SOUNDS[0].id);
  const [selectedVariant, setSelectedVariant] = useState<'hi' | 'lo'>('lo');

  const handleAdd = () => {
    const sound = AVAILABLE_SOUNDS.find((s) => s.id === selectedSound);
    if (sound) {
      onAddTrack(sound.id, sound.name, selectedVariant);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 24px',
        backgroundColor: '#16213e',
        borderBottom: '1px solid #0f3460',
        flexWrap: 'wrap',
      }}
    >
      <span style={{ color: '#aaa', fontSize: '14px' }}>Add Track:</span>
      <select
        value={selectedSound}
        onChange={(e) => setSelectedSound(e.target.value)}
        style={{
          padding: '8px 12px',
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
        {AVAILABLE_SOUNDS.map((sound) => (
          <option key={sound.id} value={sound.id}>
            {sound.name}
          </option>
        ))}
      </select>

      <select
        value={selectedVariant}
        onChange={(e) => setSelectedVariant(e.target.value as 'hi' | 'lo')}
        style={{
          padding: '8px 12px',
          backgroundColor: '#0f3460',
          border: '1px solid #1a1a2e',
          borderRadius: '4px',
          color: '#eee',
          fontSize: '14px',
          fontFamily: 'inherit',
          cursor: 'pointer',
          outline: 'none',
          minWidth: '70px',
        }}
      >
        <option value="lo">Lo</option>
        <option value="hi">Hi</option>
      </select>

      <button
        onClick={handleAdd}
        style={{
          padding: '8px 20px',
          backgroundColor: '#e94560',
          border: 'none',
          borderRadius: '4px',
          color: '#fff',
          fontSize: '14px',
          fontFamily: 'inherit',
          cursor: 'pointer',
          fontWeight: 600,
          transition: 'background-color 0.2s, transform 0.1s',
        }}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        + Add Track
      </button>
    </div>
  );
});