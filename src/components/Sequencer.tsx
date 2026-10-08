import { memo } from 'react';
import { TrackRow } from './TrackRow';
import { Transport } from './Transport';
import { AddTrack } from './AddTrack';
import { useSong } from '../hooks/useSong';
import { useSequencer } from '../hooks/useSequencer';
import { useAudio } from '../hooks/useAudio';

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
    setSoundVariant,
    setTrackName,
    togglePlay,
    stop,
  } = useSong();

  useSequencer();
  useAudio();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1a1a2e', color: '#eee' }}>
      {/* Transport */}
      <Transport
        isPlaying={isPlaying}
        tempo={song.tempo}
        steps={song.steps}
        onTogglePlay={togglePlay}
        onStop={stop}
        onTempoChange={setTempo}
        onStepsChange={setSteps}
      />

      {/* Add Track */}
      <AddTrack onAddTrack={addTrack} />

      {/* Track Grid */}
      <div style={{ padding: '16px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', paddingLeft: '100px' }}>
          {Array.from({ length: song.steps }, (_, i) => (
            <div
              key={i}
              style={{
                width: '28px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                color: i === playhead ? '#e94560' : '#555',
                fontWeight: i === playhead ? 'bold' : 'normal',
                backgroundColor: i === playhead ? 'rgba(233, 69, 96, 0.1)' : 'transparent',
                borderRadius: '4px',
                border: i % 4 === 3 ? '1px solid #0f3460' : 'none',
                borderLeft: 'none',
                borderRight: 'none',
                transition: 'all 0.05s',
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
              onToggleStep={(stepIndex) => toggleStep(track.id, stepIndex)}
              onSoundVariantChange={(variant) => setSoundVariant(track.id, variant)}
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