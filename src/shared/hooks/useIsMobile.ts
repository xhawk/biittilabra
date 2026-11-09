import { useState, useEffect } from 'react';

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if window is available (for SSR compatibility)
    if (typeof window === 'undefined') {
      return;
    }

    // Create media query for mobile detection
    const mediaQuery = window.matchMedia('(max-width: 767px)');

    // Additional check for pointer: coarse (touch devices)
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    // Initial check
    const checkMobile = () => {
      // Width is the deciding factor
      const isSmallScreen = mediaQuery.matches;
      setIsMobile(isSmallScreen);
    };

    // Set initial state
    checkMobile();

    // Listen for changes
    const handleMediaQueryChange = () => {
      checkMobile();
    };

    const handlePointerQueryChange = () => {
      checkMobile();
    };

    mediaQuery.addEventListener('change', handleMediaQueryChange);
    pointerQuery.addEventListener('change', handlePointerQueryChange);

    // Also listen for resize events as a fallback
    const handleResize = () => {
      checkMobile();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
      pointerQuery.removeEventListener('change', handlePointerQueryChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return isMobile;
}
