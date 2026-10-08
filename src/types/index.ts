export type SoundVariant = 'hi' | 'lo';

export interface Sound {
  id: string;
  name: string;
  variant: SoundVariant;
}

export interface Track {
  id: string;
  name: string;
  sound: Sound;
  steps: boolean[];
}

export interface Song {
  tempo: number;
  steps: number;
  tracks: Track[];
}

// Default sounds available
export const AVAILABLE_SOUNDS: { id: string; name: string }[] = [
  { id: 'kick', name: 'Kick' },
  { id: 'snare', name: 'Snare' },
  { id: 'hihat', name: 'Hi-Hat' },
];

export function createDefaultSong(): Song {
  return {
    tempo: 120,
    steps: 16,
    tracks: [
      {
        id: 'track-1',
        name: 'Kick',
        sound: { id: 'kick', name: 'Kick', variant: 'lo' },
        steps: Array(16).fill(false),
      },
      {
        id: 'track-2',
        name: 'Snare',
        sound: { id: 'snare', name: 'Snare', variant: 'lo' },
        steps: Array(16).fill(false),
      },
      {
        id: 'track-3',
        name: 'Hi-Hat',
        sound: { id: 'hihat', name: 'Hi-Hat', variant: 'hi' },
        steps: Array(16).fill(false),
      },
    ],
  };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}