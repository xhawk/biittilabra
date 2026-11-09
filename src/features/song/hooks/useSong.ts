import { useCallback, useState } from 'react';
import type { Song } from '../../../lib/types';
import { createDefaultSong } from '../../../lib/types';

export function useSong() {
  const [song, setSong] = useState<Song>(createDefaultSong);
  const [playhead, setPlayhead] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleStep = useCallback((trackId: string, stepIndex: number) => {
    setSong((prev) => ({
      ...prev,
      tracks: prev.tracks.map((track) =>
        track.id === trackId
          ? { ...track, steps: track.steps.map((step, i) => (i === stepIndex ? !step : step)) }
          : track
      ),
    }));
  }, []);

  const setTempo = useCallback((tempo: number) => {
    setSong((prev) => ({ ...prev, tempo: Math.max(60, Math.min(240, tempo)) }));
  }, []);

  const setSteps = useCallback((steps: number) => {
    const validSteps = [8, 16, 32].includes(steps) ? steps : 16;
    setSong((prev) => ({
      ...prev,
      steps: validSteps,
      tracks: prev.tracks.map((track) => ({
        ...track,
        steps: Array(validSteps).fill(false),
      })),
    }));
    setPlayhead(0);
  }, []);

  const addTrack = useCallback((soundId: string, soundName: string) => {
    setSong((prev) => ({
      ...prev,
      tracks: [
        ...prev.tracks,
        {
          id: `${soundId}-lo`,
          name: `${soundName} Lo`,
          soundId,
          soundName,
          variant: 'lo' as const,
          steps: Array(prev.steps).fill(false),
          editable: true,
        },
        {
          id: `${soundId}-hi`,
          name: `${soundName} Hi`,
          soundId,
          soundName,
          variant: 'hi' as const,
          steps: Array(prev.steps).fill(false),
          editable: true,
        },
      ],
    }));
  }, []);

  const removeTrack = useCallback((trackId: string) => {
    setSong((prev) => ({
      ...prev,
      tracks: prev.tracks.filter((t) => t.id !== trackId),
    }));
  }, []);

  const setTrackName = useCallback((trackId: string, name: string) => {
    setSong((prev) => ({
      ...prev,
      tracks: prev.tracks.map((track) =>
        track.id === trackId ? { ...track, name } : track
      ),
    }));
  }, []);

  const advancePlayhead = useCallback(() => {
    setPlayhead((prev) => (prev + 1) % song.steps);
  }, [song.steps]);

  const resetPlayhead = useCallback(() => {
    setPlayhead(0);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const stop = useCallback(() => {
    setIsPlaying(false);
    resetPlayhead();
  }, [resetPlayhead]);

  const exportSong = useCallback(() => {
    const dataStr = JSON.stringify(song, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `trax-song-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [song]);

  const importSong = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedSong: unknown = JSON.parse(e.target?.result as string);
        
        // Validate the imported song structure
        if (importedSong && typeof importedSong === 'object') {
          const songObj = importedSong as Record<string, unknown>;
          
          if (typeof songObj.tempo === 'number' && 
              typeof songObj.steps === 'number' && 
              Array.isArray(songObj.tracks)) {
            
            const validSteps = [8, 16, 32].includes(songObj.steps as number) 
              ? songObj.steps as number 
              : 16;
            
            setSong({
              tempo: Math.max(60, Math.min(240, songObj.tempo as number)),
              steps: validSteps,
              tracks: (songObj.tracks as Array<Record<string, unknown>>).map(t => ({
                id: t.id as string,
                name: t.name as string,
                soundId: t.soundId as string,
                soundName: t.soundName as string,
                variant: (t.variant === 'hi' ? 'hi' : 'lo') as 'hi' | 'lo',
                steps: (t.steps as boolean[]) || Array(validSteps).fill(false),
                editable: (t.editable as boolean) || false,
              })),
            });
            setPlayhead(0);
            setIsPlaying(false);
          }
        }
      } catch (error) {
        console.error('Failed to import song:', error);
        alert('Failed to import song. Please check the file format.');
      }
    };
    reader.readAsText(file);
  }, []);

  const newSong = useCallback(() => {
    setSong(createDefaultSong());
    setPlayhead(0);
    setIsPlaying(false);
  }, []);

  return {
    song,
    playhead,
    isPlaying,
    toggleStep,
    setTempo,
    setSteps,
    addTrack,
    removeTrack,
    setTrackName,
    advancePlayhead,
    resetPlayhead,
    togglePlay,
    stop,
    exportSong,
    importSong,
    newSong,
  };
}
