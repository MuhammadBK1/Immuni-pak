import { useAccessibility } from '../context/AccessibilityContext';
import './AccessibilityMenu.css';

function AccessibilityMenu() {
  const { largeFonts, highContrast, toggleLargeFonts, toggleHighContrast } = useAccessibility();

  return (
    <div className="accessibility-menu">
      <button className="accessibility-toggle" title="Accessibility Settings">
        <span>♿</span>
      </button>
      <div className="accessibility-options">
        <h3>Accessibility Settings</h3>
        <div className="option-item">
          <label>
            <input
              type="checkbox"
              checked={largeFonts}
              onChange={toggleLargeFonts}
            />
            <span>Large Fonts</span>
          </label>
        </div>
        <div className="option-item">
          <label>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={toggleHighContrast}
            />
            <span>High Contrast</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default AccessibilityMenu;

