import React from 'react';

export default function Scroll3DSectionWrapper({ children, id, className = '', style = {} }) {
  return (
    <div
      id={id}
      style={{
        margin: '0 auto',
        width: '100%',
        position: 'relative',
        zIndex: 5,
        pointerEvents: 'auto',
        opacity: 1
      }}
    >
      <div
        className={className}
        style={{
          ...style,
          transform: 'none',
          opacity: 1,
          position: 'relative',
          pointerEvents: 'auto',
          zIndex: 5
        }}
      >
        {children}
      </div>
    </div>
  );
}
