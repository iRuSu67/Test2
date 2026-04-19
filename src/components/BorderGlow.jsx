import { useRef } from 'react';
import './BorderGlow.css';

const BorderGlow = ({
  children,
  className = '',
  backgroundColor = '#120F17',
  borderRadius = 28,
  // Keeping props for API compatibility so nothing breaks
  edgeSensitivity, glowColor, glowRadius, glowIntensity, coneSpread, animated, colors, fillOpacity
}) => {
  return (
    <div
      className={`border-glow-card ${className}`}
      style={{
        '--card-bg': backgroundColor,
        '--border-radius': `${borderRadius}px`,
      }}
    >
      <div className="border-glow-inner">
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
