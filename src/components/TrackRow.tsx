import { memo } from 'react';
import { StepButton } from './StepButton';
import { Track } from '../types';

interface TrackRowProps {
  track: Track;
  playhead: number;
  onToggleStep: (stepIndex: number) => void;
  onSoundVariantChange: (variant: 'hi' | 'lo') => void;
  onNameChange: (name: string) => void;
  onRemove: () => void;
}

export const TrackRow = memo(function TrackRow({
  track,
  playhead,
  onToggleStep,
  onSoundVariantChange,
  onNameChange,
  onRemove,
}: TrackRowProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0' }}>
      {/* Track name input */}
      <input
        type="text"
        value={track.name}
        onChange={(e) => onNameChange(e.target.value)}
        style={{
          width: '80px',
          padding: '6px 8px',
          backgroundColor: '#16213e',
          border: '1px solid #0f3460',
          borderRadius: '4px',
          color: '#eee',
          fontSize: '14px',
          fontFamily: 'inherit',
          outline: 'none',
        }}
        onFocus={(e) => (e.target.style.borderColor = '#e94560')}
        onBlur={(e) => (e.target.style.borderColor = '#0f3460')}
      />

      {/* Sound variant selector */}
      <select
        value={track.sound.variant}
        onChange={(e) => onSoundVariantChange(e.target.value as 'hi' | 'lo')}
        style={{
          padding: '6px 8px',
          backgroundColor: '#16213e',
          border: '1px solid #0f3460',
          borderRadius: '4px',
          color: '#eee',
          fontSize: '13px',
          fontFamily: 'inherit',
          cursor: 'pointer',
          outline: 'none',
          minWidth: '60px',
        }}
      >
        <option value="lo">Lo</option>
        <option value="hi">Hi</option>
      </select>

      {/* Step buttons */}
      <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
        {track.steps.map((step, index) => (
          <StepButton
            key={index}
            active={step}
            isCurrentStep={index === playhead}
            onClick={() => onToggleStep(index)}
          />
        ))}
      </div>

      {/* Remove button */}
      <button
        onClick={onRemove}
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '4px',
          border: 'none',
          backgroundColor: 'transparent',
          color: '#666',
          cursor: 'pointer',
          fontSize: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#e94560')}
        onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
        aria-label="Remove track"
        title="Remove track"
      >
        ×
      </button>
    </div>
  );
});