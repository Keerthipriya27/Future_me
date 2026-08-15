import React, { useState } from 'react';
import { BTS_MEMBERS } from '../data/btsMembers';
import BTSMemberAvatar from './BTSMemberAvatar';
import { ArrowRight, X, Sparkles } from 'lucide-react';
import ThreeDCardTilt from './ThreeDCardTilt';

export default function BTSSection({ activeMemberId, onSelectMember }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedModalMember, setSelectedModalMember] = useState(null);

  const currentMember = BTS_MEMBERS[currentIdx];

  const handleNextMember = () => {
    setCurrentIdx((prev) => (prev + 1) % BTS_MEMBERS.length);
  };

  return (
    <section id="bts" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      {/* Today's Little Push Rotating Feature Card */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="sticker sticker-gold">Peace 💜</span>
          <span className="font-handwriting" style={{ fontSize: '1.25rem', color: '#7A6658', fontWeight: '700' }}>
            Relax ✦
          </span>
        </div>

        <ThreeDCardTilt maxTilt={10} depth={30}>
          <div
            className="scrapbook-card"
            style={{
              background: '#FFFFFF',
              border: '2px solid #24150F',
              boxShadow: '0 18px 40px rgba(36,21,15,0.12), 4px 4px 0px #24150F',
              padding: '36px 28px',
              display: 'grid',
              gridTemplateColumns: 'auto 1fr auto',
              gap: '28px',
              alignItems: 'center'
            }}
            className="push-card-grid"
          >
            {/* BTS Member Polaroid Photograph */}
            <BTSMemberAvatar memberId={currentMember.id} size={110} variant="polaroid" />

            {/* Quotes & info */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: '900', color: '#24150F' }}>
                  {currentMember.name}
                </h3>
                <span
                  style={{
                    background: '#F3E8D0',
                    border: '2px solid #24150F',
                    borderRadius: '12px',
                    padding: '2px 10px',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    color: '#24150F'
                  }}
                >
                  {currentMember.title}
                </span>
              </div>

              <p className="font-serif" style={{ fontSize: '1.35rem', fontWeight: '800', color: '#24150F', marginBottom: '6px' }}>
                “{currentMember.quote}”
              </p>

              <p style={{ color: '#7A6658', fontSize: '1rem', fontWeight: '500' }}>
                {currentMember.longQuote}
              </p>
            </div>

            {/* Action button */}
            <div>
              <button onClick={handleNextMember} className="btn-brutal" style={{ padding: '14px 24px', fontSize: '0.95rem' }}>
                NEXT MEMBER <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </ThreeDCardTilt>
      </div>

      {/* Collectible Motivation Wall */}
      <div>
        <div style={{ marginBottom: '24px' }}>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: '900',
              textTransform: 'uppercase',
              color: '#24150F'
            }}
          >
            MY LITTLE MOTIVATION WALL 💜
          </h2>
          <p style={{ color: '#7A6658', fontWeight: '500', fontSize: '1.05rem' }}>
            Click any member photograph to view their full inspiration note.
          </p>
        </div>

        {/* 7 Member Cards Grid in 3D Card Tilt */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '24px'
          }}
        >
          {BTS_MEMBERS.map((m) => {
            const isSelected = activeMemberId === m.id;
            return (
              <ThreeDCardTilt key={m.id} maxTilt={14} depth={20}>
                <div
                  onClick={() => setSelectedModalMember(m)}
                  className="photo-polaroid-frame"
                  style={{
                    cursor: 'pointer',
                    background: '#FFFFFF',
                    borderColor: '#24150F',
                    boxShadow: '0 12px 28px rgba(36,21,15,0.1), 3px 3px 0px #24150F',
                    height: '100%'
                  }}
                >
                  <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'center' }}>
                    <BTSMemberAvatar memberId={m.id} size={100} variant="polaroid" showBadge={false} />
                  </div>

                  <h4 className="font-serif" style={{ fontSize: '1.25rem', fontWeight: '900', color: '#24150F', marginBottom: '4px' }}>
                    {m.name}
                  </h4>
                  <p className="font-handwriting" style={{ fontSize: '1.2rem', color: '#7A6658', fontWeight: '700', marginBottom: '8px' }}>
                    “{m.quote}”
                  </p>

                  <div
                    style={{
                      background: '#FFF9ED',
                      border: '2px solid #24150F',
                      borderRadius: '12px',
                      padding: '4px 10px',
                      fontSize: '0.75rem',
                      fontWeight: '800',
                      color: '#24150F'
                    }}
                  >
                    {m.trait}
                  </div>
                </div>
              </ThreeDCardTilt>
            );
          })}
        </div>
      </div>

      {/* Member Detail Expand Modal */}
      {selectedModalMember && (
        <div className="modal-backdrop">
          <div
            className="scrapbook-card"
            style={{
              maxWidth: '500px',
              width: '100%',
              background: '#FFFFFF',
              position: 'relative',
              textAlign: 'center',
              border: '3px solid #24150F'
            }}
          >
            <button
              onClick={() => setSelectedModalMember(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: '#FFFFFF',
                border: '2px solid #24150F',
                borderRadius: '8px',
                padding: '4px',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            <div style={{ marginBottom: '16px', display: 'inline-block' }}>
              <BTSMemberAvatar memberId={selectedModalMember.id} size={120} variant="polaroid" showBadge={false} />
            </div>

            <h3 className="font-serif" style={{ fontSize: '2rem', fontWeight: '900', color: '#24150F' }}>
              {selectedModalMember.name}
            </h3>
            <p style={{ fontWeight: '800', color: '#7A6658', fontSize: '0.95rem', marginBottom: '16px' }}>
              {selectedModalMember.title}
            </p>

            <div
              style={{
                background: '#FFF9ED',
                border: '2px solid #24150F',
                borderRadius: '14px',
                padding: '20px',
                marginBottom: '24px',
                boxShadow: '3px 3px 0px #24150F',
                textAlign: 'left'
              }}
            >
              <h4 className="font-serif" style={{ fontSize: '1.3rem', fontWeight: '900', marginBottom: '8px', color: '#24150F' }}>
                “{selectedModalMember.quote}”
              </h4>
              <p style={{ color: '#7A6658', fontWeight: '500', fontSize: '1rem', lineHeight: '1.5' }}>
                {selectedModalMember.longQuote}
              </p>
            </div>

            <button
              onClick={() => {
                onSelectMember(selectedModalMember.id);
                setSelectedModalMember(null);
              }}
              className="btn-brutal"
              style={{ width: '100%', padding: '14px', fontSize: '1.05rem' }}
            >
              USE AS TODAY'S MOTIVATION ✦
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .push-card-grid { grid-template-columns: 1fr !important; text-align: center; }
          .push-card-grid > div { justifyContent: center; }
        }
      `}</style>
    </section>
  );
}
