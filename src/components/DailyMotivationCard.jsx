import React, { useState } from 'react';
import { MOTIVATIONAL_QUOTES, getRandomQuote } from '../data/quotes';
import { Sparkles, RefreshCw } from 'lucide-react';
import { BTS_GROUPS } from '../data/btsMembers';

export default function DailyMotivationCard() {
  const [currentQuote, setCurrentQuote] = useState(MOTIVATIONAL_QUOTES[0]);
  const groupPoster = BTS_GROUPS[3] || BTS_GROUPS[0];

  const handleNext = () => {
    setCurrentQuote(getRandomQuote());
  };

  return (
    <section style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      <div
        className="scrapbook-card tilt-right"
        style={{
          background: '#FFFFFF',
          border: '3px solid #2B2723',
          boxShadow: '6px 6px 0px #2B2723',
          padding: '32px 28px',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          gap: '24px',
          alignItems: 'center',
          position: 'relative'
        }}
        className="motivation-card-grid"
      >
        <div className="tape-strip" />

        {/* Poster Thumbnail /images/bts/bts_group4.jpg */}
        <div
          style={{
            width: '100px',
            height: '110px',
            borderRadius: '6px',
            border: '2px solid #2B2723',
            overflow: 'hidden',
            boxShadow: '3px 3px 0px #2B2723'
          }}
        >
          <img src={groupPoster.url} alt={groupPoster.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="sticker sticker-beige">DAILY REMINDER ✨</span>
            <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#6E655C' }}>
              TAG: {currentQuote.tag}
            </span>
          </div>

          <h3 className="font-serif" style={{ fontSize: '1.5rem', fontWeight: '900', color: '#2B2723', marginBottom: '6px' }}>
            “{currentQuote.quote}”
          </h3>
          <p className="font-handwriting" style={{ fontSize: '1.25rem', color: '#6E655C', fontWeight: '700' }}>
            — {currentQuote.author}
          </p>
        </div>

        <div>
          <button onClick={handleNext} className="btn-brutal" style={{ padding: '12px 24px', fontSize: '0.95rem' }}>
            <RefreshCw size={16} /> ANOTHER ONE ✨
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .motivation-card-grid { grid-template-columns: 1fr !important; text-align: center; }
          .motivation-card-grid > div { justifyContent: center; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
