import React from 'react';
import { Compass, Sparkles, Heart } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import ThreeDCardTilt from './ThreeDCardTilt';
import BTSMemberAvatar from './BTSMemberAvatar';

export default function CurrentSelfSection() {
  return (
    <section style={{ maxWidth: '1200px', margin: '0 auto 60px auto', padding: '0 20px' }}>
      <ThreeDCardTilt maxTilt={10} depth={25}>
        <div
          className="scrapbook-card"
          style={{
            background: '#FFFFFF',
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto',
            gap: '28px',
            alignItems: 'center',
            border: '2px solid #24150F',
            boxShadow: '0 15px 35px rgba(36,21,15,0.1), 4px 4px 0px #24150F'
          }}
          className="mindset-card-grid"
        >
          {/* User Photo Badge (FULL PHOTO VISIBLE) */}
          <div
            style={{
              width: '135px',
              height: '155px',
              background: '#F3E8D0',
              border: '2px solid #24150F',
              borderRadius: '8px',
              boxShadow: '3px 3px 0px #24150F',
              padding: '4px 4px 12px 4px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '115px',
                borderRadius: '4px',
                border: '1px solid #24150F',
                background: '#FFFFFF',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={USER_PROFILE.photoLetter}
                alt="Keerthi Mindset Full Photo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>
            <div className="font-handwriting" style={{ fontSize: '0.9rem', color: '#7A6658', fontWeight: '700', marginTop: '2px' }}>
              Today's me ✦
            </div>
          </div>

          {/* Text Content */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="sticker sticker-gold">MY MINDSET ✦</span>
              <span className="font-handwriting" style={{ fontSize: '1.2rem', color: '#7A6658', fontWeight: '700' }}>
                Where I stand today 📖
              </span>
            </div>

            <h3 className="font-serif" style={{ fontSize: '1.55rem', fontWeight: '800', color: '#24150F', marginBottom: '8px' }}>
              “I don't need to be perfect today. I just need to move forward.”
            </h3>

            <p style={{ color: '#7A6658', fontSize: '1.05rem', fontWeight: '500' }}>
              Every small habit, every written letter, and every focus sprint creates a physical link to the person waiting for me in the future.
            </p>
          </div>

          {/* BTS Member Companion - RM */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <BTSMemberAvatar memberId="rm" size={85} variant="polaroid" showBadge={false} />
            <span style={{ fontSize: '0.7rem', fontWeight: '800', color: '#7A6658' }}>JOURNEY GUIDE</span>
          </div>
        </div>
      </ThreeDCardTilt>

      <style>{`
        @media (max-width: 768px) {
          .mindset-card-grid { grid-template-columns: 1fr !important; text-align: center; }
          .mindset-card-grid > div { justifyContent: center; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
