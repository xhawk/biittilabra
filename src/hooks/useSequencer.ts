import { useEffect, useRef, useCallback } from 'react';

interface UseSequencerProps {
  triggerSound: (soundType: string, variant: 'hi' | 'lo', volume?: number) => Promise<void>;
  isInitialized: boolean;
  isPlaying: boolean;
  advancePlayhead: () => void;
  stop: () => void;
  song: {
    tempo: number;
    steps: number;
    tracks: Array<{
      id: string;
      soundId: string;
      variant: 'hi' | 'lo';
      steps: boolean[];
    }>;
  };
  playhead: number;
}

export function useSequencer({ 
  triggerSound, 
  isInitialized, 
  isPlaying,
  advancePlayhead,
  stop,
  song,
  playhead,
}: UseSequencerProps) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastPlayheadRef = useRef(playhead);
  // Use a ref to track the current effect "generation" to avoid stale cleanup
  const effectGenerationRef = useRef(0);

  // Calculate step duration in milliseconds
  const stepDuration = (60 / song.tempo) * (4 / song.steps) * 1000;

  console.log('[useSequencer] Render:', { isPlaying, isInitialized, stepDuration, tempo: song.tempo, steps: song.steps });

  // Trigger sounds for current playhead position
  const triggerCurrentStep = useCallback(() => {
    console.log('[useSequencer] triggerCurrentStep:', playhead);
    if (!isInitialized) return;
    
    song.tracks.forEach((track) => {
      if (track.steps[playhead]) {
        void triggerSound(track.soundId, track.variant);
      }
    });
  }, [song.tracks, playhead, triggerSound, isInitialized]);

  // Start/stop the sequencer
  useEffect(() => {
    const currentGeneration = ++effectGenerationRef.current;
    console.log('[useSequencer] Effect:', currentGeneration, 'isPlaying:', isPlaying, 'isInitialized:', isInitialized);
    
    if (isPlaying && isInitialized) {
      console.log('[useSequencer] Starting interval, stepDuration:', stepDuration);
      intervalRef.current = setInterval(() => {
        // Verify this effect is still the current one
        if (effectGenerationRef.current !== currentGeneration) return;
        console.log('[useSequencer] Interval tick, advancing playhead');
        advancePlayhead();
      }, stepDuration);
    } else {
      console.log('[useSequencer] Clearing interval');
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      // Only clean up if this is still the current effect
      if (effectGenerationRef.current === currentGeneration) {
        console.log('[useSequencer] Cleanup:', currentGeneration);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
    };
  }, [isPlaying, isInitialized, stepDuration, advancePlayhead]);

  // Trigger sounds when playhead changes
  useEffect(() => {
    console.log('[useSequencer] Playhead changed:', playhead, 'isPlaying:', isPlaying);
    if (isPlaying && playhead !== lastPlayheadRef.current) {
      triggerCurrentStep();
    }
    lastPlayheadRef.current = playhead;
  }, [playhead, isPlaying, triggerCurrentStep]);

  // Stop sequencer when song changes significantly
  useEffect(() => {
    if (playhead >= song.steps) {
      stop();
    }
  }, [playhead, song.steps, stop]);

  return {
    stepDuration,
  };
}