import React, { useState } from 'react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import { BTS_GROUPS } from '../data/btsMembers';
import { triggerLavenderConfetti } from '../utils/confetti';

export default function WelcomeLandingScreen({ onEnterWorld }) {
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    triggerLavenderConfetti();
    setIsExiting(true);
    setTimeout(() => {
      onEnterWorld();
    }, 600);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'radial-gradient(circle at 50% 40%, #FFF9ED 0%, #F3E8D0 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        opacity: isExiting ? 0 : 1,
        transform: isExiting ? 'scale(1.05) translateZ(-50px)' : 'scale(1)',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: isExiting ? 'none' : 'auto'
      }}
    >
      {/* Background Subtle Sparkle Accent */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.85rem',
          fontWeight: '800',
          color: '#B8955A',
          letterSpacing: '0.2em',
          textTransform: 'uppercase'
        }}
      >
        ✦ FUTURE ME · PERSONAL UNIVERSE & TIME CAPSULE ✦
      </div>

      <div
        style={{
          maxWidth: '780px',
          width: '100%',
          textAlign: 'center',
          position: 'relative'
        }}
      >
        {/* Photos Stage: Keerthi's Photo & BTS Group Photo floating in harmony */}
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
          {/* Keerthi's Main Photo /images/me/keerthi1.jpeg */}
          <div
            className="photo-polaroid-frame"
            style={{
              width: '220px',
              padding: '10px 10px 20px 10px',
              background: '#FFFFFF',
              border: '2px solid #24150F',
              boxShadow: '0 20px 45px rgba(36,21,15,0.18)',
              borderRadius: '16px',
              transform: 'rotate(-4deg)'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '240px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #24150F'
              }}
            >
              <img
                src={USER_PROFILE.photoMain}
                alt="Keerthi"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="font-handwriting" style={{ fontSize: '1.25rem', color: '#24150F', fontWeight: '700', marginTop: '8px' }}>
              Keerthi ✦
            </div>
          </div>

          {/* BTS Group Photo /images/bts/bts_group1.jpg */}
          <div
            className="photo-polaroid-frame"
            style={{
              width: '280px',
              padding: '10px 10px 20px 10px',
              background: '#FFFFFF',
              border: '2px solid #24150F',
              boxShadow: '0 20px 45px rgba(36,21,15,0.18)',
              borderRadius: '16px',
              transform: 'rotate(4deg)'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '240px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #24150F'
              }}
            >
              <img
                src={BTS_GROUPS[0].url}
                alt="BTS Group"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="font-handwriting" style={{ fontSize: '1.25rem', color: '#24150F', fontWeight: '700', marginTop: '8px' }}>
              BTS 7 Hearts 💜
            </div>
          </div>
        </div>

        {/* Title & Tagline */}
        <h1
          className="font-serif"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: '900',
            lineHeight: '1.05',
            color: '#24150F',
            marginBottom: '14px',
            textTransform: 'uppercase'
          }}
        >
          WELCOME TO MY WORLD ✦
        </h1>

        <p
          style={{
            fontSize: '1.2rem',
            color: '#7A6658',
            fontWeight: '500',
            maxWidth: '560px',
            margin: '0 auto 36px auto',
            lineHeight: '1.5'
          }}
        >
          A personal digital time capsule & 3D storybook journey where goals, daily actions, future letters, and BTS motivation live together.
        </p>

        {/* Enter World Button */}
        <button
          onClick={handleEnter}
          className="btn-brutal"
          style={{
            fontSize: '1.3rem',
            padding: '20px 48px',
            borderRadius: '40px',
            background: '#B8955A',
            color: '#24150F',
            border: '2px solid #24150F',
            boxShadow: '0 15px 35px rgba(184, 149, 90, 0.4)'
          }}
        >
          ENTER KEERTHI'S WORLD <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
