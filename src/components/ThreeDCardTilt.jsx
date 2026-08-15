import React from 'react';

export default function ThreeDCardTilt({ children, style = {}, className = '' }) {
  return (
    <div
      className={className}
      style={{
        width: '100%',
        position: 'relative',
        zIndex: 5,
        pointerEvents: 'auto',
        ...style
      }}
    >
      {children}
    </div>
  );
}
