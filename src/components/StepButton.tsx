import { memo } from 'react';

interface StepButtonProps {
  active: boolean;
  isCurrentStep: boolean;
  onClick: () => void;
}

export const StepButton = memo(function StepButton({ active, isCurrentStep, onClick }: StepButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '28px',
        height: '28px',
        borderRadius: '4px',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: active ? '#e94560' : isCurrentStep ? '#2a2a4a' : '#16213e',
        boxShadow: active
          ? '0 0 8px #e94560, inset 0 -2px 4px rgba(0,0,0,0.3)'
          : isCurrentStep
          ? '0 0 4px #0f3460, inset 0 -2px 4px rgba(0,0,0,0.3)'
          : 'inset 0 -2px 4px rgba(0,0,0,0.3)',
        transition: 'all 0.05s ease',
        outline: 'none',
      }}
      onMouseDown={(e) => {
        (e.target as HTMLButtonElement).style.transform = 'scale(0.95)';
      }}
      onMouseUp={(e) => {
        (e.target as HTMLButtonElement).style.transform = 'scale(1)';
      }}
      onMouseLeave={(e) => {
        (e.target as HTMLButtonElement).style.transform = 'scale(1)';
      }}
      aria-label={active ? 'Step active' : 'Step inactive'}
      aria-pressed={active}
    />
  );
});