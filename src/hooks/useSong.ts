import { useCallback, useState } from 'react';
import { Song, Track, createDefaultSong, generateId } from '../types';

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

  const addTrack = useCallback((soundId: string, soundName: string, variant: 'hi' | 'lo' = 'lo') => {
    setSong((prev) => ({
      ...prev,
      tracks: [
        ...prev.tracks,
        {
          id: generateId(),
          name: soundName,
          sound: { id: soundId, name: soundName, variant },
          steps: Array(prev.steps).fill(false),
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

  const setSoundVariant = useCallback((trackId: string, variant: 'hi' | 'lo') => {
    setSong((prev) => ({
      ...prev,
      tracks: prev.tracks.map((track) =>
        track.id === trackId ? { ...track, sound: { ...track.sound, variant } } : track
      ),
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

  return {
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
    advancePlayhead,
    resetPlayhead,
    togglePlay,
    stop,
  };
}