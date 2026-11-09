import type { Track, Song } from '../../../lib/types';

// Instrument color mapping
export const INSTRUMENT_COLORS: Record<string, string> = {
  kick: '#e94560',    // Red
  snare: '#f39c12',   // Orange
  hihat: '#f1c40f',   // Yellow
  clap: '#9b59b6',    // Purple
  tom: '#1abc9c',      // Cyan/Teal
};

// Instrument display names
export const INSTRUMENT_NAMES: Record<string, string> = {
  kick: 'Kick',
  snare: 'Snare',
  hihat: 'Hi-Hat',
  clap: 'Clap',
  tom: 'Tom',
};

// Instrument icons (using emoji)
export const INSTRUMENT_ICONS: Record<string, string> = {
  kick: '🥁',
  snare: '🪘',
  hihat: '🔺',
  clap: '👏',
  tom: '🟣',
};

// Cell state type for mobile grid
export type CellState = 'off' | 'lo' | 'hi' | 'lo+hi';

// Get cell state for a given instrument and step
export function getCellState(
  tracks: Track[],
  soundId: string,
  stepIndex: number
): CellState {
  const hiTrack = tracks.find(t => t.soundId === soundId && t.variant === 'hi');
  const loTrack = tracks.find(t => t.soundId === soundId && t.variant === 'lo');

  const hiActive = hiTrack?.steps[stepIndex] ?? false;
  const loActive = loTrack?.steps[stepIndex] ?? false;

  if (hiActive && loActive) return 'lo+hi';
  if (hiActive) return 'hi';
  if (loActive) return 'lo';
  return 'off';
}

// Cycle through cell states
export function cycleCellState(currentState: CellState): CellState {
  const cycleOrder: CellState[] = ['off', 'lo', 'hi', 'lo+hi'];
  const currentIndex = cycleOrder.indexOf(currentState);
  const nextIndex = (currentIndex + 1) % cycleOrder.length;
  return cycleOrder[nextIndex];
}

// Get the color for a cell based on instrument and state
export function getCellColor(instrumentId: string, state: CellState): string {
  const baseColor = INSTRUMENT_COLORS[instrumentId] || '#666';
  
  switch (state) {
    case 'off':
      return '#1a1a2e';
    case 'lo':
      // Dimmed version of the instrument color (~50-60% brightness)
      return adjustBrightness(baseColor, 0.55);
    case 'hi':
      // Full brightness with glow
      return baseColor;
    case 'lo+hi':
      // Full brightness (we'll use gradient in CSS)
      return baseColor;
    default:
      return '#1a1a2e';
  }
}

// Helper to adjust brightness of a hex color
export function adjustBrightness(hex: string, factor: number): string {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Parse r, g, b values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Adjust each channel
  const adjustedR = Math.min(255, Math.max(0, Math.round(r * factor)));
  const adjustedG = Math.min(255, Math.max(0, Math.round(g * factor)));
  const adjustedB = Math.min(255, Math.max(0, Math.round(b * factor)));
  
  // Convert back to hex
  return `#${adjustedR.toString(16).padStart(2, '0')}${adjustedG.toString(16).padStart(2, '0')}${adjustedB.toString(16).padStart(2, '0')}`;
}

// Get instrument IDs in order
export const INSTRUMENT_ORDER: string[] = ['kick', 'hihat', 'snare', 'tom', 'clap'];

// Get all instrument IDs
export function getInstrumentIds(song: Song): string[] {
  const instrumentIds = new Set<string>();
  song.tracks.forEach(track => {
    instrumentIds.add(track.soundId);
  });
  // Return in our preferred order
  return INSTRUMENT_ORDER.filter(id => instrumentIds.has(id));
}

// Toggle a cell state and return the new track states
export function toggleCellState(
  tracks: Track[],
  soundId: string,
  stepIndex: number
): Track[] {
  const hiTrack = tracks.find(t => t.soundId === soundId && t.variant === 'hi');
  const loTrack = tracks.find(t => t.soundId === soundId && t.variant === 'lo');

  if (!hiTrack || !loTrack) {
    return tracks;
  }

  const hiActive = hiTrack.steps[stepIndex];
  const loActive = loTrack.steps[stepIndex];

  // Current state
  let currentState: CellState = 'off';
  if (hiActive && loActive) currentState = 'lo+hi';
  else if (hiActive) currentState = 'hi';
  else if (loActive) currentState = 'lo';

  // Next state
  const nextState = cycleCellState(currentState);

  // Update tracks based on next state
  const newTracks = tracks.map(track => {
    if (track.soundId !== soundId) return track;
    
    const newSteps = [...track.steps];
    
    if (track.variant === 'hi') {
      newSteps[stepIndex] = nextState === 'hi' || nextState === 'lo+hi';
    }
    
    if (track.variant === 'lo') {
      newSteps[stepIndex] = nextState === 'lo' || nextState === 'lo+hi';
    }
    
    return { ...track, steps: newSteps };
  });

  return newTracks;
}
