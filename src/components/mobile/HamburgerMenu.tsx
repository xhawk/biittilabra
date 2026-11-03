import { memo, useState, useRef, useEffect } from 'react';

interface HamburgerMenuProps {
  onClear: () => void;
  onOpen: () => void;
  onSave: () => void;
}

export const HamburgerMenu = memo(function HamburgerMenu({ onClear, onOpen, onSave }: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  const handleClearClick = () => {
    onClear();
    setIsOpen(false);
  };

  const handleOpenClick = () => {
    onOpen();
    setIsOpen(false);
  };

  const handleSaveClick = () => {
    onSave();
    setIsOpen(false);
  };

  return (
    <div
      ref={menuRef}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Hamburger icon button */}
      <button
        onPointerDown={(e) => {
          e.preventDefault();
          toggleMenu();
        }}
        style={{
          width: '44px',
          height: '44px',
          minWidth: '44px',
          minHeight: '44px',
          borderRadius: '6px',
          border: 'none',
          backgroundColor: isOpen ? '#0f3460' : '#2a2a4a',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '24px',
          display: 'grid',
          placeItems: 'center',
          padding: 0,
          margin: 0,
          transition: 'all 0.2s',
          touchAction: 'manipulation',
        }}
        aria-label="Menu"
        aria-expanded={isOpen}
      >
        <span style={{ position: 'relative', top: '-3px' }}>
          {isOpen ? '✕' : '☰'}
        </span>
      </button>

      {/* Menu dropdown */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            marginTop: '4px',
            minWidth: '140px',
            backgroundColor: '#16213e',
            border: '1px solid #0f3460',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            zIndex: 1000,
            padding: '8px 0',
          }}
          role="menu"
        >
          <button
            onPointerDown={(e) => {
              e.preventDefault();
              handleSaveClick();
            }}
            style={{
              width: '100%',
              padding: '12px 16px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '14px',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all 0.2s',
              touchAction: 'manipulation',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0f3460';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            role="menuitem"
          >
            💾 Save
          </button>
          <button
            onPointerDown={(e) => {
              e.preventDefault();
              handleOpenClick();
            }}
            style={{
              width: '100%',
              padding: '12px 16px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '14px',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all 0.2s',
              touchAction: 'manipulation',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0f3460';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            role="menuitem"
          >
            📂 Open
          </button>
          <button
            onPointerDown={(e) => {
              e.preventDefault();
              handleClearClick();
            }}
            style={{
              width: '100%',
              padding: '12px 16px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '14px',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all 0.2s',
              touchAction: 'manipulation',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0f3460';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            role="menuitem"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
});
