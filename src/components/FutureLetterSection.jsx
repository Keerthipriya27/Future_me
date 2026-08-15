import React, { useState } from 'react';
import { Mail, Lock, Unlock, Sparkles, Send } from 'lucide-react';
import { triggerHeartConfetti } from '../utils/confetti';
import { USER_PROFILE } from '../data/userProfile';
import ThreeDCardTilt from './ThreeDCardTilt';

export default function FutureLetterSection({ letters, onSaveLetter, onActionTrigger }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [unlockDate, setUnlockDate] = useState('2026-12-31');
  const [isFolding, setIsFolding] = useState(false);
  const [sealedSuccess, setSealedSuccess] = useState(false);

  const handleSeal = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsFolding(true);
    triggerHeartConfetti();

    setTimeout(() => {
      onSaveLetter({
        title: title.trim() || 'A Letter to My Future Self',
        content: content.trim(),
        unlockDate,
        date: new Date().toISOString().split('T')[0],
        sealed: true
      });
      setIsFolding(false);
      setSealedSuccess(true);
      setTitle('');
      setContent('');
      onActionTrigger();
    }, 700);
  };

  return (
    <section id="letter" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      <div style={{ marginBottom: '24px' }}>
        <span className="sticker sticker-gold" style={{ marginBottom: '8px', display: 'inline-block' }}>
          TIME CAPSULE 💌
        </span>
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
            fontWeight: '900',
            textTransform: 'uppercase',
            color: '#24150F'
          }}
        >
          A LETTER TO THE ME I’M BECOMING
        </h2>
        <p style={{ color: '#7A6658', fontWeight: '500', fontSize: '1.05rem' }}>
          Write something your future self needs to hear today.
        </p>
      </div>

      {/* Desk Letter Paper Card */}
      <ThreeDCardTilt maxTilt={8} depth={35}>
        <div
          className={`scrapbook-card ${isFolding ? 'animate-envelope-fold' : ''}`}
          style={{
            background: '#FFF9ED',
            border: '3px solid #24150F',
            boxShadow: '0 20px 50px rgba(36,21,15,0.15), 4px 4px 0px #24150F',
            padding: '40px 32px',
            position: 'relative',
            borderRadius: '16px',
            marginBottom: '40px'
          }}
        >
          {/* Header Row with Postage Stamp (using photo 4: keerthi4.jpeg) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '20px',
              marginBottom: '24px',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ flexGrow: 1, maxWidth: 'calc(100% - 110px)' }}>
              <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
                LETTER TITLE
              </label>
              <input
                type="text"
                placeholder="e.g. To the me on Graduation Day..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  border: '2px solid #24150F',
                  borderRadius: '12px',
                  fontWeight: '700',
                  fontSize: '1.1rem',
                  background: '#FFFFFF',
                  color: '#24150F'
                }}
              />
            </div>

            {/* Postage Stamp Badge - KEERTHI PHOTO 4 (keerthi4.jpeg) */}
            <div
              style={{
                width: '86px',
                height: '105px',
                background: '#F3E8D0',
                border: '2px dashed #24150F',
                borderRadius: '8px',
                padding: '4px',
                textAlign: 'center',
                boxShadow: '0 8px 18px rgba(36,21,15,0.18)',
                flexShrink: 0
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '74px',
                  borderRadius: '4px',
                  border: '1px solid #24150F',
                  overflow: 'hidden',
                  background: '#FFFFFF'
                }}
              >
                <img
                  src={USER_PROFILE.photoProgress}
                  alt="Keerthi Postage Stamp"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center'
                  }}
                />
              </div>
              <div style={{ fontSize: '0.65rem', fontWeight: '900', color: '#24150F', marginTop: '3px' }}>
                KEERTHI ✦
              </div>
            </div>
          </div>

          <form onSubmit={handleSeal}>
            <div style={{ marginBottom: '20px' }}>
              <label className="font-serif" style={{ display: 'block', fontWeight: '900', fontSize: '1.6rem', marginBottom: '8px', color: '#24150F' }}>
                DEAR FUTURE ME,
              </label>
              <textarea
                rows={7}
                placeholder="Write your dreams, worries, hopes, and promises here. Your future self is listening..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                  width: '100%',
                  padding: '18px',
                  border: '2px solid #24150F',
                  borderRadius: '12px',
                  fontSize: '1.25rem',
                  fontFamily: 'Caveat, cursive',
                  fontWeight: '700',
                  lineHeight: '1.6',
                  background: '#FFFFFF',
                  color: '#24150F'
                }}
                required
              />
            </div>

            {/* Unlock Date and Seal Action */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '2px dashed #C8B294'
              }}
            >
              <div>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '4px', color: '#24150F' }}>
                  UNLOCK DATE 📅
                </label>
                <input
                  type="date"
                  value={unlockDate}
                  onChange={(e) => setUnlockDate(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '2px solid #24150F',
                    borderRadius: '10px',
                    fontWeight: '700',
                    background: '#FFFFFF'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn-brutal"
                style={{
                  fontSize: '1.1rem',
                  padding: '14px 28px',
                  background: '#B8955A',
                  color: '#24150F'
                }}
              >
                SEAL THIS LETTER 💌
              </button>
            </div>
          </form>

          {sealedSuccess && (
            <div
              style={{
                marginTop: '20px',
                background: '#F3E8D0',
                border: '2px solid #24150F',
                boxShadow: '3px 3px 0px #24150F',
                padding: '14px 20px',
                borderRadius: '12px',
                fontWeight: '800',
                textAlign: 'center',
                color: '#24150F'
              }}
            >
              ✦ Sealed. Future you will find this someday. 🤎
            </div>
          )}
        </div>
      </ThreeDCardTilt>

      {/* Archive of Sealed Letters */}
      {letters.length > 0 && (
        <div>
          <h3 className="font-serif" style={{ fontSize: '1.4rem', fontWeight: '900', marginBottom: '16px', color: '#24150F' }}>
            SEALED TIME CAPSULES ({letters.length})
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {letters.map((letter) => (
              <ThreeDCardTilt key={letter.id} maxTilt={10} depth={15}>
                <div className="scrapbook-card" style={{ background: '#FFF9ED', height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span className="sticker sticker-gold">SEALED CAPSULE</span>
                    <Lock size={16} color="#24150F" />
                  </div>
                  <h4 className="font-serif" style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '6px', color: '#24150F' }}>
                    {letter.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: '#7A6658', fontWeight: '700', marginBottom: '12px' }}>
                    Written: {letter.date} · Unlocks: {letter.unlockDate}
                  </p>
                  <div
                    style={{
                      background: '#FFFFFF',
                      border: '2px solid #24150F',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontSize: '0.9rem',
                      fontFamily: 'Caveat, cursive',
                      fontWeight: '700',
                      color: '#7A6658'
                    }}
                  >
                    "{letter.content.substring(0, 70)}..."
                  </div>
                </div>
              </ThreeDCardTilt>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
