import React from 'react';

export default function Ticker() {
  const items = [
    '✦ BUILDING MY FUTURE ONE DAY AT A TIME ✦',
    'AN OLD BOOK THAT SURVIVED TIME & BECAME BEAUTIFUL AGAIN 📖',
    'DARK CHOCOLATE · AGED PAPER · VINTAGE GOLD 🍫',
    'YOUR FUTURE IS CREATED TODAY ✦',
    '7 MEMBERS · ENDLESS MOTIVATION 🤎',
    'DREAM BIG · START ANYWAY ✦'
  ];

  return (
    <div
      style={{
        background: '#24150F',
        color: '#F3E8D0',
        borderBottom: '2px solid #B8955A',
        overflow: 'hidden',
        padding: '8px 0',
        fontSize: '0.85rem',
        fontFamily: 'Playfair Display, Georgia, serif',
        fontWeight: '700',
        letterSpacing: '0.08em',
        position: 'relative',
        zIndex: 50
      }}
    >
      <div className="ticker-track">
        {[...items, ...items, ...items].map((text, idx) => (
          <span key={idx} style={{ padding: '0 24px', display: 'inline-block' }}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
