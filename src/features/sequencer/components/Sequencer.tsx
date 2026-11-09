import { memo, useCallback, useEffect } from 'react';
import { TrackRow } from './TrackRow';
import { Transport } from '../../transport/components/Transport';
import { useSong } from '../../song/hooks/useSong';
import { useSequencer } from '../hooks/useSequencer';
import { useAudio } from '../../audio/hooks/useAudio';
import { AddTrack } from './AddTrack';

export const Sequencer = memo(function Sequencer() {
  const {
    song,
    playhead,
    isPlaying,
    toggleStep,
    setTempo,
    setSteps,
    addTrack,
    removeTrack,
    setTrackName,
    togglePlay,
    stop,
    advancePlayhead,
    exportSong,
    importSong,
    newSong,
  } = useSong();

  const { triggerSound, initializeAudio, isInitialized } = useAudio();

  // Debug: log state changes
  useEffect(() => {
    console.log('[Sequencer] isPlaying:', isPlaying, 'isInitialized:', isInitialized);
  }, [isPlaying, isInitialized]);

  useSequencer({ 
    triggerSound, 
    isInitialized, 
    isPlaying,
    advancePlayhead,
    stop,
    song,
    playhead,
  });

  // Handle play button click - ensure audio is initialized
  const handleTogglePlay = useCallback(() => {
    console.log('[Sequencer] Play button clicked');
    // Call both synchronously so React can batch the state updates
    initializeAudio();
    togglePlay();
  }, [initializeAudio, togglePlay]);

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

  // Wrapper to play sound when step is toggled ON
  const handleToggleStep = useCallback(
    (trackId: string, stepIndex: number) => {
      const track = song.tracks.find((t) => t.id === trackId);
      const wasActive = track?.steps[stepIndex];
      
      toggleStep(trackId, stepIndex);
      
      // Play sound only when step is turned ON (not when turned off)
      if (track && !wasActive) {
        void triggerSound(track.soundId, track.variant);
      }
    },
    [song.tracks, toggleStep, triggerSound]
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1a1a2e', color: '#eee' }}>
      {/* Transport */}
      <Transport
        isPlaying={isPlaying}
        tempo={song.tempo}
        steps={song.steps}
        onTogglePlay={handleTogglePlay}
        onStop={stop}
        onTempoChange={setTempo}
        onStepsChange={setSteps}
        onSave={exportSong}
        onOpen={handleOpen}
        onNew={newSong}
      />

      {/* Add Track */}
      <AddTrack onAddTrack={addTrack} />

      {/* Step numbers header */}
      <div style={{ padding: '16px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '16px', paddingLeft: '112px' }}>
          {Array.from({ length: song.steps }, (_, i) => (
            <div
              key={i}
              style={{
                flex: '1 1 0',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                color: i === playhead ? '#e94560' : '#555',
                fontWeight: i === playhead ? 'bold' : 'normal',
                backgroundColor: i === playhead ? 'rgba(233, 69, 96, 0.1)' : 'transparent',
                borderRadius: '6px',
                border: i % 4 === 3 ? '1px solid #0f3460' : 'none',
                borderLeft: 'none',
                borderRight: 'none',
                transition: 'all 0.05s',
                minWidth: '0',
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {song.tracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              playhead={playhead}
              onToggleStep={(stepIndex) => handleToggleStep(track.id, stepIndex)}
              onNameChange={(name) => setTrackName(track.id, name)}
              onRemove={() => removeTrack(track.id)}
            />
          ))}

          {song.tracks.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#555' }}>
              <p>No tracks yet. Add a track above to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
