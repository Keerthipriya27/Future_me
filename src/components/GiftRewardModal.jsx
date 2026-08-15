import React from 'react';
import { X, Gift, Award, Sparkles, Heart } from 'lucide-react';
import { BTS_GROUPS } from '../data/btsMembers';
import { USER_PROFILE } from '../data/userProfile';

export default function GiftRewardModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" style={{ zIndex: 220 }}>
      <div
        className="scrapbook-card"
        style={{
          maxWidth: '560px',
          width: '100%',
          background: 'linear-gradient(135deg, #FFF9ED 0%, #F3E8D0 100%)',
          border: '3px solid #B8955A',
          boxShadow: '0 30px 80px rgba(36,21,15,0.35)',
          borderRadius: '28px',
          padding: '40px 32px',
          position: 'relative',
          textAlign: 'center'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#FFFFFF',
            border: '1px solid #C8B294',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} color="#24150F" />
        </button>

        {/* Gift Icon & Celebration Title */}
        <div style={{ marginBottom: '20px' }}>
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: '#B8955A',
              margin: '0 auto 16px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 30px rgba(184, 149, 90, 0.4)'
            }}
          >
            <Gift size={44} color="#24150F" />
          </div>

          <span className="sticker sticker-dark" style={{ marginBottom: '8px', display: 'inline-block' }}>
            30-DAY STREAK COMPLETED 🎁 ✦
          </span>
          <h2 className="font-serif" style={{ fontSize: '2.2rem', fontWeight: '900', color: '#24150F' }}>
            YOU DID IT, KEERTHI!
          </h2>
          <p style={{ color: '#7A6658', fontSize: '1.05rem', fontWeight: '600', marginTop: '4px' }}>
            30 Days of Promises Kept · 30 Chocolates Unwrapped
          </p>
        </div>

        {/* Certificate Card */}
        <div
          style={{
            background: '#FFFFFF',
            border: '2px solid #24150F',
            borderRadius: '20px',
            padding: '24px',
            marginBottom: '24px',
            boxShadow: '0 12px 30px rgba(36,21,15,0.08)',
            position: 'relative'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '14px' }}>
            <img
              src={USER_PROFILE.photoMain}
              alt="Keerthi"
              style={{ width: '60px', height: '60px', borderRadius: '50%', border: '2px solid #24150F', objectFit: 'cover' }}
            />
            <img
              src={BTS_GROUPS[4].url}
              alt="BTS Group Celebration"
              style={{ width: '100px', height: '60px', borderRadius: '10px', border: '2px solid #24150F', objectFit: 'cover' }}
            />
          </div>

          <h3 className="font-serif" style={{ fontSize: '1.4rem', fontWeight: '900', color: '#24150F', marginBottom: '6px' }}>
            DIPLOMA OF CONSISTENCY ✦
          </h3>
          <p className="font-handwriting" style={{ fontSize: '1.25rem', color: '#7A6658', fontWeight: '700', lineHeight: '1.4' }}>
            “You proved to yourself that you are someone who shows up, no matter what. Future-you is smiling.”
          </p>
        </div>

        <button
          onClick={onClose}
          className="btn-brutal"
          style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: '#B8955A', color: '#24150F' }}
        >
          CLAIM GIFT & KEEP GOING 💜
        </button>
      </div>
    </div>
  );
}
