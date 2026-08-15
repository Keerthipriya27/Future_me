import React from 'react';
import { ArrowDown, Sparkles, Heart, ArrowRight } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import { BTS_GROUPS } from '../data/btsMembers';
import { triggerLavenderConfetti } from '../utils/confetti';

export default function OpeningCoverPage({ onStepInside }) {
  const handleEnterClick = () => {
    triggerLavenderConfetti();
    if (onStepInside) {
      onStepInside();
    } else {
      const elem = document.getElementById('hero');
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="welcome-cover"
      style={{
        minHeight: '100vh',
        height: 'auto',
        width: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        borderBottom: '3px solid #B8955A',
        overflow: 'visible',
        background: '#1A0E0A'
      }}
    >
      {/* FULL-SCREEN BTS GROUP BACKDROP WALLPAPER (OBJECT FIT CONTAIN — ALL MEMBERS 100% VISIBLE) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1A0E0A',
          zIndex: 0
        }}
      >
        <img
          src={BTS_GROUPS[0].url}
          alt="BTS Whole Group Wallpaper"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: 'brightness(0.7)'
          }}
        />
        {/* Subtle Vignette Overlay for Text Legibility without Obscuring Members */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(26,14,10,0.3) 0%, rgba(26,14,10,0.85) 100%)'
          }}
        />
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div
        style={{
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '48px',
          alignItems: 'center'
        }}
      >
        {/* FAR LEFT: KEERTHI'S EXTRA-LARGE 3D CUTOUT FIGURE (FULL PHOTO VISIBLE) */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '360px',
              height: '480px',
              filter: 'drop-shadow(0 30px 60px rgba(0, 0, 0, 0.7))',
              transition: 'transform 0.4s ease'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '240px 240px 36px 36px',
                border: '4px solid #B8955A',
                overflow: 'hidden',
                background: '#FFF9ED',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={USER_PROFILE.photoMain}
                alt="Keerthi Full Photo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>

            {/* Floating Gold Label Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-16px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#B8955A',
                color: '#24150F',
                border: '2px solid #FFF9ED',
                borderRadius: '24px',
                padding: '8px 32px',
                fontSize: '1rem',
                fontWeight: '900',
                whiteSpace: 'nowrap',
                boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
                fontFamily: 'Playfair Display, Georgia, serif'
              }}
            >
              KEERTHI ✦
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: CLEARLY ALIGNED EDITORIAL TEXT & ACTIONS */}
        <div style={{ textAlign: 'left', color: '#FFF9ED' }}>
          <div style={{ marginBottom: '20px' }}>
            <span className="sticker sticker-gold" style={{ fontSize: '0.9rem', padding: '8px 24px' }}>
              WELCOME TO MY PERSONAL UNIVERSE ✦
            </span>
          </div>

          <h1
            className="font-serif"
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: '900',
              lineHeight: '1.05',
              color: '#FFF9ED',
              letterSpacing: '-0.02em',
              marginBottom: '24px',
              textTransform: 'uppercase'
            }}
          >
            FUTURE ME ✦ <br />
            <span style={{ color: '#B8955A', fontStyle: 'italic', fontSize: '0.85em' }}>
              DIGITAL TIME CAPSULE
            </span>
          </h1>

          <p
            style={{
              color: '#C8B294',
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              fontWeight: '500',
              marginBottom: '40px',
              lineHeight: '1.6',
              maxWidth: '620px'
            }}
          >
            Welcome to my personal digital universe — a diary where I track my goals, daily actions, future letters, and progress alongside BTS.
            <br />
            Step inside, unwrap 30 days of chocolates, and watch future-me unfold.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px' }}>
            <button
              onClick={handleEnterClick}
              className="btn-brutal"
              style={{
                fontSize: '1.35rem',
                padding: '22px 54px',
                background: '#B8955A',
                color: '#24150F'
              }}
            >
              STEP INSIDE MY WORLD <ArrowRight size={24} />
            </button>

            <div
              onClick={handleEnterClick}
              style={{
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '800',
                color: '#C8B294',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '6px'
              }}
            >
              <span>OR SCROLL DOWN TO EXPLORE</span>
              <ArrowDown size={18} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
