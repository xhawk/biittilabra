import { useEffect, useRef, useCallback } from 'react';
import { useSong } from './useSong';
import { useAudio } from './useAudio';

export function useSequencer() {
  const { song, playhead, isPlaying, advancePlayhead, stop } = useSong();
  const { triggerSound, isInitialized } = useAudio();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastPlayheadRef = useRef(playhead);

  // Calculate step duration in milliseconds
  const stepDuration = (60 / song.tempo) * (4 / song.steps) * 1000;

  // Trigger sounds for current playhead position
  const triggerCurrentStep = useCallback(() => {
    if (!isInitialized) return;
    
    song.tracks.forEach((track) => {
      if (track.steps[playhead]) {
        triggerSound(track.sound.id, track.sound.variant);
      }
    });
  }, [song.tracks, playhead, triggerSound, isInitialized]);

  // Start/stop the sequencer
  useEffect(() => {
    if (isPlaying && isInitialized) {
      intervalRef.current = setInterval(() => {
        advancePlayhead();
      }, stepDuration);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, isInitialized, stepDuration, advancePlayhead]);

  // Trigger sounds when playhead changes
  useEffect(() => {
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