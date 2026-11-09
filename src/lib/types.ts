export interface Sound {
  id: string;
  name: string;
}

export interface Track {
  id: string;
  name: string;
  soundId: string;
  soundName: string;
  variant: 'hi' | 'lo';
  steps: boolean[];
  editable: boolean;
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
  { id: 'clap', name: 'Clap' },
  { id: 'tom', name: 'Tom' },
];

export function createDefaultSong(): Song {
  const defaultTracks: Track[] = [];
  
  for (const sound of AVAILABLE_SOUNDS) {
    for (const variant of ['lo', 'hi'] as const) {
      defaultTracks.push({
        id: `${sound.id}-${variant}`,
        name: `${sound.name} ${variant === 'hi' ? 'Hi' : 'Lo'}`,
        soundId: sound.id,
        soundName: sound.name,
        variant,
        steps: Array(16).fill(false),
        editable: false,
      });
    }
  }

  return {
    tempo: 120,
    steps: 16,
    tracks: defaultTracks,
  };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
