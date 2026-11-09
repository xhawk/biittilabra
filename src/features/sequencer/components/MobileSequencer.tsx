import { memo, useCallback } from 'react';
import { MobileGrid } from './MobileGrid';
import { MobileTransport } from '../../transport/components/MobileTransport';
import { HamburgerMenu } from '../../ui/components/HamburgerMenu';
import { useSong } from '../../song/hooks/useSong';
import { useSequencer } from '../hooks/useSequencer';
import { useAudio } from '../../audio/hooks/useAudio';

export const MobileSequencer = memo(function MobileSequencer() {
  const {
    song,
    playhead,
    isPlaying,
    togglePlay,
    stop,
    setTempo,
    newSong,
    toggleStep,
    advancePlayhead,
    exportSong,
    importSong,
  } = useSong();

  const { triggerSound, initializeAudio, isInitialized } = useAudio();

  // Handle cell tap - cycles through OFF -> LO -> HI -> LO+HI -> OFF
  const handleCellTap = useCallback((soundId: string, stepIndex: number) => {
    // Find the hi and lo tracks for this soundId
    const hiTrack = song.tracks.find(t => t.soundId === soundId && t.variant === 'hi');
    const loTrack = song.tracks.find(t => t.soundId === soundId && t.variant === 'lo');
    
    if (!hiTrack || !loTrack) return;
    
    const hiActive = hiTrack.steps[stepIndex];
    const loActive = loTrack.steps[stepIndex];
    
    // Cycle through states: off -> lo -> hi -> lo+hi -> off
    if (!hiActive && !loActive) {
      // OFF -> LO: turn lo on
      toggleStep(loTrack.id, stepIndex);
      void triggerSound(soundId, 'lo');
    } else if (!hiActive && loActive) {
      // LO -> HI: turn lo off, hi on
      toggleStep(loTrack.id, stepIndex);
      toggleStep(hiTrack.id, stepIndex);
      void triggerSound(soundId, 'hi');
    } else if (hiActive && !loActive) {
      // HI -> LO+HI: turn lo on
      toggleStep(loTrack.id, stepIndex);
      void triggerSound(soundId, 'hi');
    } else {
      // LO+HI -> OFF: turn both off (no sound)
      toggleStep(loTrack.id, stepIndex);
      toggleStep(hiTrack.id, stepIndex);
    }
  }, [song.tracks, toggleStep, triggerSound]);

  // Handle play button
  const handleTogglePlay = useCallback(() => {
    initializeAudio();
    togglePlay();
  }, [initializeAudio, togglePlay]);

  // Handle stop button
  const handleStop = useCallback(() => {
    stop();
  }, [stop]);

  // Handle tempo change
  const handleTempoChange = useCallback((newTempo: number) => {
    setTempo(newTempo);
  }, [setTempo]);

  // Handle clear
  const handleClear = useCallback(() => {
    newSong();
  }, [newSong]);

  // Handle open file
  const handleOpen = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        importSong(file);
      }
    };
    input.click();
  }, [importSong]);

  // Handle save
  const handleSave = useCallback(() => {
    exportSong();
  }, [exportSong]);

  // Set up the sequencer
  useSequencer({ 
    triggerSound, 
    isInitialized, 
    isPlaying,
    advancePlayhead,
    stop: handleStop,
    song,
    playhead,
  });

  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#1a1a2e',
        color: '#eee',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      }}
    >
      {/* Top bar with title, hamburger menu, and legend */}
      <div
        style={{
          padding: '12px 16px',
          paddingTop: 'calc(12px + env(safe-area-inset-top))',
          backgroundColor: '#16213e',
          borderBottom: '1px solid #0f3460',
          fontSize: '14px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <HamburgerMenu onNew={handleClear} onOpen={handleOpen} onSave={handleSave} />
            <span style={{ fontWeight: 600, color: '#fff' }}>
              Biittilabra
            </span>
          </div>
          <span style={{ fontSize: '11px', color: '#666' }}>
            tap cycles: OFF → LO → HI → LO+HI
          </span>
        </div>
      </div>

      {/* Grid */}
      <MobileGrid
        song={song}
        playhead={playhead}
        onCellTap={handleCellTap}
        onInstrumentPreview={(soundId) => {
          void triggerSound(soundId, 'hi');
        }}
      />

      {/* Transport */}
      <MobileTransport
        isPlaying={isPlaying}
        tempo={song.tempo}
        onTogglePlay={handleTogglePlay}
        onStop={handleStop}
        onTempoChange={handleTempoChange}
      />
    </div>
  );
});
