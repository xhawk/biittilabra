import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getAudioContext,
  resumeAudioContext,
  playSound,
  setMasterVolume,
  getMasterGain,
} from '../utils/audio';

export function useAudio() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [masterVolume, setMasterVolumeState] = useState(0.7);
  const initializedRef = useRef(false);

  useEffect(() => {
    const initAudio = async () => {
      if (initializedRef.current) return;
      
      // Initialize on first user interaction
      const handleInteraction = async () => {
        await resumeAudioContext();
        setIsInitialized(true);
        initializedRef.current = true;
        document.removeEventListener('click', handleInteraction);
        document.removeEventListener('keydown', handleInteraction);
      };

      document.addEventListener('click', handleInteraction);
      document.addEventListener('keydown', handleInteraction);

      return () => {
        document.removeEventListener('click', handleInteraction);
        document.removeEventListener('keydown', handleInteraction);
      };
    };

    initAudio();
  }, []);

  const triggerSound = useCallback(
    (soundType: string, variant: 'hi' | 'lo', volume: number = 1.0) => {
      if (!isInitialized) return;
      playSound(soundType, variant, volume);
    },
    [isInitialized]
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
  };
}