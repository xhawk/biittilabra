import { memo } from 'react';
import type { CellState } from '../types/mobileTypes';
import { INSTRUMENT_COLORS, INSTRUMENT_NAMES } from '../types/mobileTypes';

interface MobileCellProps {
  instrumentId: string;
  stepIndex: number;
  state: CellState;
  isPlayhead: boolean;
  onPointerDown: () => void;
}

// Get aria label for a cell
export function getCellAriaLabel(instrumentId: string, stepIndex: number, state: CellState): string {
  const instrumentName = INSTRUMENT_NAMES[instrumentId] || instrumentId;
  const stepNumber = stepIndex + 1;
  
  switch (state) {
    case 'off':
      return `${instrumentName} step ${stepNumber}: off`;
    case 'lo':
      return `${instrumentName} step ${stepNumber}: lo on`;
    case 'hi':
      return `${instrumentName} step ${stepNumber}: hi on`;
    case 'lo+hi':
      return `${instrumentName} step ${stepNumber}: hi and lo on`;
    default:
      return `${instrumentName} step ${stepNumber}`;
  }
}

// Adjust brightness of a hex color
function adjustBrightness(hex: string, factor: number): string {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  const adjustedR = Math.min(255, Math.max(0, Math.round(r * factor)));
  const adjustedG = Math.min(255, Math.max(0, Math.round(g * factor)));
  const adjustedB = Math.min(255, Math.max(0, Math.round(b * factor)));
  
  return `#${adjustedR.toString(16).padStart(2, '0')}${adjustedG.toString(16).padStart(2, '0')}${adjustedB.toString(16).padStart(2, '0')}`;
}

// Get the dimmed color for LO state
function getLoColor(instrumentId: string): string {
  const baseColor = INSTRUMENT_COLORS[instrumentId] || '#666';
  return adjustBrightness(baseColor, 0.55);
}

export const MobileCell = memo(function MobileCell({
  instrumentId,
  stepIndex,
  state,
  isPlayhead,
  onPointerDown,
}: MobileCellProps) {
  const color = INSTRUMENT_COLORS[instrumentId] || '#666';
  const loColor = getLoColor(instrumentId);
  
  // Get background style based on state
  const getBackground = (): string => {
    switch (state) {
      case 'off':
        return '#16213e';
      case 'lo':
        return loColor;
      case 'hi':
        return color;
      case 'lo+hi':
        // Use gradient for split fill: top half bright (HI), bottom half dim (LO)
        return `linear-gradient(to bottom, ${color} 50%, ${loColor} 50%)`;
      default:
        return '#16213e';
    }
  };

  const getBoxShadow = (): string | undefined => {
    switch (state) {
      case 'hi':
        return `0 0 12px ${color}`;
      case 'lo+hi':
        return `0 0 8px ${color}`;
      default:
        return undefined;
    }
  };

  const background = getBackground();
  const boxShadow = getBoxShadow();

  return (
    <button
      onPointerDown={(e) => {
        e.preventDefault();
        onPointerDown();
      }}
      style={{
        flex: '1 1 0',
        minWidth: '44px',
        height: '28px',
        border: isPlayhead ? `2px solid ${color}` : 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'all 0.05s ease',
        outline: 'none',
        touchAction: 'manipulation',
        background: background,
        boxShadow: boxShadow,
        padding: 0,
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        // Disable default button styling
        appearance: 'none',
        WebkitAppearance: 'none',
        borderColor: color,
      }}
      onPointerEnter={(e) => {
        e.preventDefault();
      }}
      aria-label={getCellAriaLabel(instrumentId, stepIndex, state)}
      aria-pressed={state !== 'off'}
      role="button"
      tabIndex={0}
    />
  );
});
