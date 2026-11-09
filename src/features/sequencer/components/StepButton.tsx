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
        flex: '1 1 0',
        height: '56px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: active ? '#e94560' : isCurrentStep ? '#2a2a4a' : '#16213e',
        boxShadow: active
          ? '0 0 12px #e94560, inset 0 -3px 6px rgba(0,0,0,0.3)'
          : isCurrentStep
          ? '0 0 6px #0f3460, inset 0 -3px 6px rgba(0,0,0,0.3)'
          : 'inset 0 -3px 6px rgba(0,0,0,0.3)',
        transition: 'all 0.05s ease',
        outline: 'none',
        minWidth: '0',
      }}
      onMouseDown={(e) => {
        (e.target as HTMLButtonElement).style.transform = 'scale(0.98)';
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
