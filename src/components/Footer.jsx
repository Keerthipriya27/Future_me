import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { BTS_GROUPS, PRABHAS_PHOTOS } from '../data/btsMembers';

export default function Footer() {
  const groupPoster = BTS_GROUPS[4] || BTS_GROUPS[0];
  const prabhasPoster = PRABHAS_PHOTOS[0];

  return (
    <footer
      style={{
        borderTop: '3px solid #B8955A',
        background: '#24150F',
        color: '#FFF9ED',
        padding: '70px 20px',
        textAlign: 'center',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* INSPIRATION POSTER CARDS GRID: BTS & PRABHAS (FULL PHOTO VISIBLE) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            marginBottom: '40px'
          }}
        >
          {/* BTS Group Photo Poster Card */}
          <div
            className="scrapbook-card"
            style={{
              padding: '18px 18px 24px 18px',
              background: '#FFF9ED',
              borderColor: '#B8955A',
              color: '#24150F',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '240px',
                borderRadius: '12px',
                border: '2px solid #24150F',
                overflow: 'hidden',
                marginBottom: '14px',
                background: '#1A0E0A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={groupPoster.url}
                alt={groupPoster.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>
            <div className="font-serif" style={{ fontSize: '1.3rem', color: '#24150F', fontWeight: '900', marginBottom: '6px' }}>
              OT7 💜
            </div>
            <p className="font-handwriting" style={{ fontSize: '1.15rem', color: '#7A6658', fontWeight: '700', margin: 0 }}>
              “Together in music, hope, and eternal youth 💜”
            </p>
          </div>

          {/* Prabhas Inspiration Poster Card (FULL PHOTO VISIBLE) */}
          <div
            className="scrapbook-card"
            style={{
              padding: '18px 18px 24px 18px',
              background: '#FFF9ED',
              borderColor: '#B8955A',
              color: '#24150F',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '240px',
                borderRadius: '12px',
                border: '2px solid #24150F',
                overflow: 'hidden',
                marginBottom: '14px',
                background: '#1A0E0A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={prabhasPoster.url}
                alt={prabhasPoster.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>
            <div className="font-serif" style={{ fontSize: '1.3rem', color: '#24150F', fontWeight: '900', marginBottom: '6px' }}>
              REBEL STAR 🤍
            </div>
            <p className="font-handwriting" style={{ fontSize: '1.15rem', color: '#7A6658', fontWeight: '700', margin: 0 }}>
              “Courage is not the absence of fear, but the triumph over it 🤍”
            </p>
          </div>
        </div>

        <div style={{ display: 'inline-block', marginBottom: '16px' }}>
          <span className="sticker sticker-gold" style={{ fontSize: '0.9rem' }}>
            PERSONAL UNIVERSE ✦
          </span>
        </div>

        <h3
          className="font-serif"
          style={{
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: '900',
            color: '#FFF9ED',
            marginBottom: '12px',
            textTransform: 'uppercase'
          }}
        >
          SEE YOU IN THE FUTURE. <br />
          <span style={{ color: '#B8955A', fontStyle: 'italic' }}>
            KEEP GOING. ✦
          </span>
        </h3>

        <p className="font-handwriting" style={{ fontSize: '1.45rem', color: '#C8B294', fontWeight: '700', marginBottom: '28px' }}>
          “dreams become goals → goals become actions → actions become progress → progress becomes your future.”
        </p>

        <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#C8B294', letterSpacing: '0.05em' }}>
          FUTURE ME DASHBOARD · CRAFTED IN DARK CHOCOLATE & VINTAGE GOLD 📖
        </div>
      </div>
    </footer>
  );
}
