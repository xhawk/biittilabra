import { memo, useState } from 'react';

interface MobileTransportProps {
  isPlaying: boolean;
  tempo: number;
  onTogglePlay: () => void;
  onStop: () => void;
  onTempoChange: (tempo: number) => void;
  onClear: () => void;
}

export const MobileTransport = memo(function MobileTransport({
  isPlaying,
  tempo,
  onTogglePlay,
  onStop,
  onTempoChange,
  onClear,
}: MobileTransportProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearTimeoutRef, setClearTimeoutRef] = useState<ReturnType<typeof setTimeout> | null>(null);

  // Handle clear with tap-again-to-confirm
  const handleClearClick = () => {
    if (showClearConfirm) {
      // Confirmed - execute clear
      onClear();
      setShowClearConfirm(false);
      if (clearTimeoutRef) {
        clearTimeout(clearTimeoutRef);
        setClearTimeoutRef(null);
      }
    } else {
      // Show confirm state briefly
      setShowClearConfirm(true);
      const timeout = setTimeout(() => {
        setShowClearConfirm(false);
      }, 2000);
      setClearTimeoutRef(timeout);
    }
  };

  // Tempo change handler
  const handleTempoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newTempo = parseInt(event.target.value, 10);
    onTempoChange(Math.max(60, Math.min(240, newTempo)));
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '12px 16px',
        paddingBottom: `calc(16px + env(safe-area-inset-bottom))`,
        backgroundColor: '#16213e',
        borderTop: '2px solid #0f3460',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Play/Pause button */}
      <button
        onPointerDown={(e) => {
          e.preventDefault();
          onTogglePlay();
        }}
        style={{
          width: '48px',
          height: '48px',
          minWidth: '48px',
          minHeight: '48px',
          borderRadius: '50%',
          border: 'none',
          backgroundColor: isPlaying ? '#2a2a4a' : '#e94560',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
          boxShadow: isPlaying ? 'none' : '0 0 16px #e94560',
          touchAction: 'manipulation',
          opacity: isPlaying ? 0.8 : 1,
        }}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '⏸' : '▶'}
      </button>

      {/* Stop button */}
      <button
        onPointerDown={(e) => {
          e.preventDefault();
          onStop();
        }}
        disabled={!isPlaying}
        style={{
          width: '40px',
          height: '40px',
          minWidth: '40px',
          minHeight: '40px',
          borderRadius: '50%',
          border: 'none',
          backgroundColor: !isPlaying ? '#2a2a4a' : '#0f3460',
          color: !isPlaying ? '#444' : '#fff',
          cursor: !isPlaying ? 'not-allowed' : 'pointer',
          fontSize: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
          touchAction: 'manipulation',
          opacity: !isPlaying ? 0.5 : 1,
        }}
        aria-label="Stop"
      >
        ⏹
      </button>

      {/* Tempo control - slider for mobile */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          minWidth: '120px',
        }}
      >
        <span
          style={{
            fontSize: '12px',
            color: '#aaa',
            whiteSpace: 'nowrap',
            minWidth: '40px',
          }}
        >
          BPM:
        </span>
        <input
          type="range"
          min={60}
          max={240}
          step={10}
          value={tempo}
          onChange={handleTempoChange}
          onPointerDown={(e) => e.preventDefault()}
          style={{
            flex: 1,
            height: '6px',
            borderRadius: '3px',
            background: 'linear-gradient(to right, #0f3460 0%, #0f3460 100%)',
            outline: 'none',
            WebkitAppearance: 'none',
            appearance: 'none',
          }}
        />
        <span
          style={{
            fontSize: '14px',
            color: '#fff',
            fontWeight: 'bold',
            minWidth: '36px',
            textAlign: 'center',
          }}
        >
          {tempo}
        </span>
      </div>

      {/* Clear button */}
      <button
        onPointerDown={(e) => {
          e.preventDefault();
          handleClearClick();
        }}
        style={{
          padding: '10px 16px',
          minWidth: '60px',
          backgroundColor: showClearConfirm ? '#e94560' : '#0f3460',
          border: 'none',
          borderRadius: '6px',
          color: '#fff',
          fontSize: '14px',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.2s',
          touchAction: 'manipulation',
          boxShadow: showClearConfirm ? '0 0 12px #e94560' : 'none',
        }}
        aria-label={showClearConfirm ? 'Confirm clear pattern' : 'Clear pattern'}
      >
        {showClearConfirm ? 'SURE?' : 'Clear'}
      </button>
    </div>
  );
});
