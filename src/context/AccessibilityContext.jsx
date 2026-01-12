import { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const [largeFonts, setLargeFonts] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    // Load preferences from localStorage
    const savedLargeFonts = localStorage.getItem('accessibility_largeFonts') === 'true';
    const savedHighContrast = localStorage.getItem('accessibility_highContrast') === 'true';
    setLargeFonts(savedLargeFonts);
    setHighContrast(savedHighContrast);
    applyAccessibilitySettings(savedLargeFonts, savedHighContrast);
  }, []);

  const applyAccessibilitySettings = (large, contrast) => {
    const root = document.documentElement;
    if (large) {
      root.style.setProperty('--font-size-base', '18px');
      root.style.setProperty('--font-size-small', '16px');
      root.style.setProperty('--font-size-large', '22px');
    } else {
      root.style.setProperty('--font-size-base', '16px');
      root.style.setProperty('--font-size-small', '14px');
      root.style.setProperty('--font-size-large', '20px');
    }

    if (contrast) {
      root.style.setProperty('--color-bg', '#ffffff');
      root.style.setProperty('--color-text', '#000000');
      root.style.setProperty('--color-primary', '#0000ff');
      root.style.setProperty('--color-success', '#008000');
      root.style.setProperty('--color-error', '#ff0000');
    } else {
      root.style.setProperty('--color-bg', '#f5f5f5');
      root.style.setProperty('--color-text', '#213547');
      root.style.setProperty('--color-primary', '#2563eb');
      root.style.setProperty('--color-success', '#059669');
      root.style.setProperty('--color-error', '#dc2626');
    }
  };

  const toggleLargeFonts = () => {
    const newValue = !largeFonts;
    setLargeFonts(newValue);
    localStorage.setItem('accessibility_largeFonts', newValue.toString());
    applyAccessibilitySettings(newValue, highContrast);
  };

  const toggleHighContrast = () => {
    const newValue = !highContrast;
    setHighContrast(newValue);
    localStorage.setItem('accessibility_highContrast', newValue.toString());
    applyAccessibilitySettings(largeFonts, newValue);
  };

  return (
    <AccessibilityContext.Provider value={{ largeFonts, highContrast, toggleLargeFonts, toggleHighContrast }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}

