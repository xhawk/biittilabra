import { memo } from 'react';
import { MobileCell } from './MobileCell';
import { INSTRUMENT_ORDER, INSTRUMENT_NAMES, INSTRUMENT_ICONS, getCellState } from '../types/mobileTypes';
import type { Song } from '../../../lib/types';

interface MobileGridProps {
  song: Song;
  playhead: number;
  onCellTap: (soundId: string, stepIndex: number) => void;
  onInstrumentPreview?: (soundId: string) => void;
}

// Step groupings for visual differentiation
const GROUP_2 = [4, 5, 6, 7]; // Steps 5-8 (subtle darker)
const GROUP_4 = [12, 13, 14, 15]; // Steps 13-16 (subtle darker)

// Steps that start a group (with gap before)
const GROUP_START_STEPS = [0, 4, 8, 12];

export const MobileGrid = memo(function MobileGrid({
  song,
  playhead,
  onCellTap,
  onInstrumentPreview,
}: MobileGridProps) {
  // Get instruments in order
  const instruments = INSTRUMENT_ORDER.filter(soundId => 
    song.tracks.some(t => t.soundId === soundId)
  );

  // Handle cell tap - cycle through states
  const handleCellTap = (soundId: string, stepIndex: number) => {
    onCellTap(soundId, stepIndex);
  };

  // Get row background color based on step grouping
  const getRowStyle = (stepIndex: number): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      display: 'flex',
      gap: '1px',
      height: '28px',
      marginBottom: '1px',
      width: '100%',
      boxSizing: 'border-box',
    };

    // Add gap before group start steps
    if (GROUP_START_STEPS.includes(stepIndex) && stepIndex > 0) {
      baseStyle.marginTop = '4px';
    }

    // Background color based on grouping
    if (GROUP_2.includes(stepIndex) || GROUP_4.includes(stepIndex)) {
      baseStyle.backgroundColor = '#1a1a2e';
    } else {
      baseStyle.backgroundColor = '#16213e';
    }

    // Highlight playhead row
    if (stepIndex === playhead) {
      baseStyle.backgroundColor = '#0f3460';
    }

    return baseStyle;
  };

  // Step number gutter
  const StepGutter = ({ stepIndex }: { stepIndex: number }) => (
    <div
      style={{
        width: '40px',
        flex: '0 0 40px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingRight: '8px',
        fontSize: '11px',
        color: '#888',
        userSelect: 'none',
        backgroundColor: stepIndex === playhead 
          ? '#0f3460'
          : (GROUP_2.includes(stepIndex) || GROUP_4.includes(stepIndex) ? '#1a1a2e' : '#16213e'),
        boxSizing: 'border-box',
      }}
    >
      {stepIndex + 1}
    </div>
  );

  // Instrument column header - uses a div instead of button for alignment
  const InstrumentHeader = ({ soundId, onPreview }: { soundId: string; onPreview?: () => void }) => {
    const name = INSTRUMENT_NAMES[soundId] || soundId;
    const icon = INSTRUMENT_ICONS[soundId] || '?';
    
    return (
      <div
        onPointerDown={(e) => {
          e.preventDefault();
          if (onPreview) {
            onPreview();
          }
        }}
        style={{
          flex: '1 1 0',
          minWidth: '44px',
          height: '36px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '11px',
          color: '#aaa',
          userSelect: 'none',
          cursor: 'pointer',
          touchAction: 'manipulation',
          borderBottom: '2px solid #0f3460',
          boxSizing: 'border-box',
        }}
        role="button"
        tabIndex={0}
        aria-label={`Preview ${name}`}
      >
        <span style={{ fontSize: '14px' }}>{icon}</span>
        <span style={{ fontSize: '10px', marginTop: '2px' }}>{name}</span>
      </div>
    );
  };

  return (
    <div
      style={{
        width: '100%',
        maxHeight: 'calc(100dvh - 120px)',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {/* Header row with instrument names */}
      <div
        style={{
          display: 'flex',
          gap: '1px',
          backgroundColor: '#16213e',
          borderBottom: '2px solid #0f3460',
          alignItems: 'stretch',
          width: '100%',
        }}
      >
        {/* Empty cell for step gutter alignment */}
        <div
          style={{
            width: '40px',
            flex: '0 0 40px',
            boxSizing: 'border-box',
          }}
        />
        {instruments.map((soundId) => (
          <InstrumentHeader
            key={soundId}
            soundId={soundId}
            onPreview={() => onInstrumentPreview?.(soundId)}
          />
        ))}
      </div>

      {/* Grid rows */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
        }}
      >
        {Array.from({ length: song.steps }, (_, stepIndex) => (
          <div
            key={stepIndex}
            style={getRowStyle(stepIndex)}
          >
            {/* Step number gutter */}
            <StepGutter stepIndex={stepIndex} />
            
            {/* Instrument cells */}
            {instruments.map((soundId) => {
              const state = getCellState(song.tracks, soundId, stepIndex);
              const isPlayhead = stepIndex === playhead;
              
              return (
                <MobileCell
                  key={`${soundId}-${stepIndex}`}
                  instrumentId={soundId}
                  stepIndex={stepIndex}
                  state={state}
                  isPlayhead={isPlayhead}
                  onPointerDown={() => handleCellTap(soundId, stepIndex)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
});
