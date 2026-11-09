import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getAudioContext,
  playSound,
  setMasterVolume,
} from '../../../lib/audio';

export function useAudio() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [masterVolume, setMasterVolumeState] = useState(0.7);
  const initializedRef = useRef(false);
  const initializingRef = useRef(false);

  const initializeAudio = useCallback(async () => {
    if (initializedRef.current || initializingRef.current) return;
    
    console.log('[Audio] Initializing audio context...');
    initializingRef.current = true;
    try {
      const ctx = getAudioContext();
      console.log('[Audio] AudioContext state:', ctx.state);
      if (ctx.state === 'suspended') {
        await ctx.resume();
        console.log('[Audio] AudioContext resumed');
      }
      initializedRef.current = true;
      setIsInitialized(true);
      console.log('[Audio] Initialized!');
    } finally {
      initializingRef.current = false;
    }
  }, []);

  useEffect(() => {
    const handleInteraction = () => {
      if (initializedRef.current || initializingRef.current) return;
      initializeAudio();
      
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('keydown', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
  }, [initializeAudio]);

  const triggerSound = useCallback(
    async (soundType: string, variant: 'hi' | 'lo', volume: number = 1.0) => {
      // Ensure audio context exists and is running
      if (!initializedRef.current) {
        await initializeAudio();
      }
      console.log('Playing sound:', soundType, variant);
      await playSound(soundType, variant, volume);
    },
    [initializeAudio]
  );

  const changeMasterVolume = useCallback((volume: number) => {
    setMasterVolumeState(volume);
    setMasterVolume(volume);
  }, []);

  return {
    isInitialized,
    masterVolume,
    triggerSound,
    setMasterVolume: changeMasterVolume,
    initializeAudio,
  };
}
