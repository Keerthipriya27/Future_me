import React from 'react';
import { ArrowRight, Sparkles, Heart, Compass, BookOpen, Clock } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import { BTS_GROUPS } from '../data/btsMembers';
import ThreeDCardTilt from './ThreeDCardTilt';

export default function HeroSection({ onStartJourney, onOpenLetter }) {
  return (
    <section
      id="hero"
      style={{
        maxWidth: '1200px',
        margin: '0 auto 80px auto',
        padding: '40px 20px',
        position: 'relative'
      }}
    >
      {/* Background 3D BTS Group Billboard */}
      <div
        style={{
          position: 'absolute',
          top: '-10px',
          right: '5%',
          width: '380px',
          height: '240px',
          borderRadius: '16px',
          border: '2px solid #B8955A',
          boxShadow: '0 20px 40px rgba(36,21,15,0.2)',
          overflow: 'hidden',
          opacity: 0.25,
          transform: 'rotateY(-15deg) rotateX(8deg) translateZ(-120px)',
          pointerEvents: 'none'
        }}
      >
        <img
          src={BTS_GROUPS[1].url}
          alt="BTS 3D Group Billboard 2"
          style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }}
        />
      </div>

      {/* Editorial Announcement Badge */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <span className="sticker sticker-gold" style={{ fontSize: '0.85rem', padding: '6px 18px' }}>
          📖 CHAPTER 01 · IMMERSIVE 3D TIME CAPSULE ✦
        </span>
      </div>

      {/* Hero Grid Container */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}
      >
        {/* Left Side: Editorial Typography & Intro Statement */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span className="sticker sticker-dark">FUTURE ME</span>
            <span className="font-handwriting" style={{ fontSize: '1.25rem', color: '#7A6658', fontWeight: '700' }}>
              Keerthi's Journey ✦
            </span>
          </div>

          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              fontWeight: '900',
              lineHeight: '1.05',
              color: '#24150F',
              marginBottom: '20px'
            }}
          >
            "I AM BUILDING <br />
            THE VERSION OF ME <br />
            <span style={{ color: '#B8955A', fontStyle: 'italic' }}>
              I DREAM ABOUT."
            </span>
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              color: '#7A6658',
              fontWeight: '500',
              lineHeight: '1.6',
              marginBottom: '28px',
              maxWidth: '520px'
            }}
          >
            {USER_PROFILE.motto}
          </p>

          {/* Quick Stats Badges */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <span className="sticker sticker-aged">⚡ START ANYWAY</span>
            <span className="sticker">🌱 DAY 01</span>
            <span className="sticker sticker-dark">✦ KEEP GOING</span>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            <button onClick={onStartJourney} className="btn-brutal" style={{ fontSize: '1.15rem', padding: '16px 32px' }}>
              START MY JOURNEY <ArrowRight size={20} />
            </button>
            <button onClick={onOpenLetter} className="btn-brutal btn-brutal-secondary" style={{ fontSize: '1.15rem', padding: '16px 26px' }}>
              OPEN MY LETTER 💌
            </button>
          </div>
        </div>

        {/* Right Side: Keerthi's Photo 2 in 3D Avatar Display (FULL PHOTO VISIBLE) */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <ThreeDCardTilt maxTilt={12} depth={30}>
            <div
              className="scrapbook-card"
              style={{
                background: '#FFFFFF',
                padding: '16px 16px 28px 16px',
                maxWidth: '380px',
                width: '100%',
                textAlign: 'center',
                position: 'relative',
                borderColor: '#24150F',
                boxShadow: '0 20px 50px rgba(36,21,15,0.18)'
              }}
            >
              {/* Photo Container using objectFit contain so full photo is 100% visible */}
              <div
                style={{
                  width: '100%',
                  height: '360px',
                  borderRadius: '16px',
                  border: '2px solid #24150F',
                  overflow: 'hidden',
                  position: 'relative',
                  background: '#F3E8D0',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <img
                  src={USER_PROFILE.photoMindset}
                  alt="Keerthi - Mindset Journey"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>

              <div className="font-serif" style={{ fontSize: '1.4rem', fontWeight: '900', color: '#24150F' }}>
                KEERTHI ✦
              </div>
              <div className="font-handwriting" style={{ fontSize: '1.25rem', color: '#7A6658', fontWeight: '700' }}>
                {USER_PROFILE.location}
              </div>
            </div>
          </ThreeDCardTilt>
        </div>
      </div>
    </section>
  );
}
