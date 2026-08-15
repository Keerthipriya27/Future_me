import React, { useState } from 'react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import { BTS_GROUPS } from '../data/btsMembers';
import { triggerLavenderConfetti } from '../utils/confetti';

export default function LandingWelcomeModal({ isOpen, onEnterWorld }) {
  if (!isOpen) return null;

  const handleEnter = () => {
    triggerLavenderConfetti();
    onEnterWorld();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'linear-gradient(135deg, #FFF9ED 0%, #F3E8D0 50%, #E5D7C2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        overflowY: 'auto'
      }}
    >
      {/* 3D Editorial Welcome Cover Card */}
      <div
        className="scrapbook-card"
        style={{
          maxWidth: '840px',
          width: '100%',
          background: '#FFFFFF',
          border: '2px solid #B8955A',
          boxShadow: '0 30px 90px rgba(36,21,15,0.25)',
          borderRadius: '32px',
          padding: '48px 40px',
          textAlign: 'center',
          position: 'relative'
        }}
      >
        {/* Top Badge */}
        <div style={{ marginBottom: '20px' }}>
          <span className="sticker sticker-gold" style={{ fontSize: '0.85rem', padding: '6px 20px' }}>
            WELCOME TO MY WORLD ✦
          </span>
        </div>

        {/* Side-by-side Photo Composition: Keerthi + BTS */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            marginBottom: '32px',
            flexWrap: 'wrap'
          }}
        >
          {/* Keerthi's Photograph */}
          <div
            style={{
              width: '160px',
              height: '210px',
              background: '#FFF9ED',
              border: '2px solid #24150F',
              borderRadius: '16px',
              padding: '8px',
              boxShadow: '0 16px 36px rgba(36,21,15,0.15)',
              transform: 'rotate(-4deg)'
            }}
          >
            <img
              src={USER_PROFILE.photoMain}
              alt="Keerthi"
              style={{
                width: '100%',
                height: 'calc(100% - 24px)',
                objectFit: 'cover',
                borderRadius: '10px'
              }}
            />
            <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#24150F', marginTop: '4px' }}>
              KEERTHI ✦
            </div>
          </div>

          {/* Sparkle Heart Divider */}
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#B8955A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#24150F',
              boxShadow: '0 8px 20px rgba(184, 149, 90, 0.4)'
            }}
          >
            <Sparkles size={24} />
          </div>

          {/* BTS Group Photo */}
          <div
            style={{
              width: '220px',
              height: '210px',
              background: '#FFF9ED',
              border: '2px solid #24150F',
              borderRadius: '16px',
              padding: '8px',
              boxShadow: '0 16px 36px rgba(36,21,15,0.15)',
              transform: 'rotate(4deg)'
            }}
          >
            <img
              src={BTS_GROUPS[0].url}
              alt="BTS Group"
              style={{
                width: '100%',
                height: 'calc(100% - 24px)',
                objectFit: 'cover',
                borderRadius: '10px'
              }}
            />
            <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#24150F', marginTop: '4px' }}>
              BTS 7 HEARTS 💜
            </div>
          </div>
        </div>

        {/* Main Title */}
        <h1
          className="font-serif"
          style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            fontWeight: '900',
            lineHeight: '1.1',
            color: '#24150F',
            marginBottom: '16px'
          }}
        >
          FUTURE ME ✦
        </h1>

        {/* Short 2-Line Brief about website */}
        <p
          style={{
            color: '#7A6658',
            fontSize: '1.15rem',
            fontWeight: '500',
            maxWidth: '640px',
            margin: '0 auto 36px auto',
            lineHeight: '1.6'
          }}
        >
          Welcome to my personal digital universe — a diary where I track my goals, daily actions, future letters, and progress alongside BTS.
          <br />
          Step inside, unwrap 30 days of chocolates, and watch future-me unfold.
        </p>

        {/* CTA Button */}
        <div>
          <button
            onClick={handleEnter}
            className="btn-brutal"
            style={{
              fontSize: '1.25rem',
              padding: '18px 48px',
              background: '#B8955A',
              color: '#24150F'
            }}
          >
            ENTER MY WORLD <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
