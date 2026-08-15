import React, { useState } from 'react';
import { X, Upload, Sparkles, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { triggerLavenderConfetti } from '../utils/confetti';

export default function StreakVerificationModal({ isOpen, onClose, dayNumber, onSubmitProof }) {
  const [note, setNote] = useState('');
  const [proofImage, setProofImage] = useState(null);

  if (!isOpen) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;

    onSubmitProof({
      note: note.trim(),
      proofUrl: proofImage || null,
      timestamp: new Date().toISOString()
    });

    triggerLavenderConfetti();
    setNote('');
    setProofImage(null);
    onClose();
  };

  return (
    <div className="modal-backdrop" style={{ zIndex: 200 }}>
      <div
        className="scrapbook-card"
        style={{
          maxWidth: '520px',
          width: '100%',
          background: '#FFF9ED',
          border: '2px solid #B8955A',
          boxShadow: '0 25px 60px rgba(36,21,15,0.3)',
          borderRadius: '24px',
          padding: '36px',
          position: 'relative'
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

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span className="sticker sticker-gold" style={{ marginBottom: '8px', display: 'inline-block' }}>
            DAY {dayNumber} CHOCOLATE VERIFICATION 🍫
          </span>
          <h3 className="font-serif" style={{ fontSize: '1.8rem', fontWeight: '900', color: '#24150F' }}>
            What did you accomplish today?
          </h3>
          <p style={{ color: '#7A6658', fontSize: '0.95rem', fontWeight: '500', marginTop: '4px' }}>
            Log your achievement and attach a proof screenshot to unwrap Day {dayNumber}'s chocolate!
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Achievement Note */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
              TODAY'S ACTION / REFLECTION ✍️
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Completed 15m focus sprint, studied 2 hours, wrote in my journal..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                border: '1px solid #B8955A',
                borderRadius: '12px',
                fontSize: '1rem',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontWeight: '600',
                background: '#FFFFFF',
                color: '#24150F'
              }}
              required
            />
          </div>

          {/* Proof Screenshot Upload */}
          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
              ATTACH PROOF / SCREENSHOT (OPTIONAL) 📸
            </label>

            <div
              style={{
                border: '2px dashed #C8B294',
                borderRadius: '14px',
                padding: '20px',
                textAlign: 'center',
                background: '#FFFFFF',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0,
                  cursor: 'pointer',
                  width: '100%',
                  height: '100%'
                }}
              />

              {proofImage ? (
                <div>
                  <img
                    src={proofImage}
                    alt="Proof Screenshot"
                    style={{ maxHeight: '140px', borderRadius: '10px', margin: '0 auto 8px auto', border: '1px solid #24150F' }}
                  />
                  <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#24150F' }}>
                    ✓ Screenshot Attached! Click to change.
                  </div>
                </div>
              ) : (
                <div>
                  <Upload size={28} color="#B8955A" style={{ margin: '0 auto 8px auto' }} />
                  <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#24150F' }}>
                    Click or drop your screenshot here
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '500', color: '#7A6658', marginTop: '2px' }}>
                    Supports PNG, JPG, WebP
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="btn-brutal"
            style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: '#B8955A', color: '#24150F' }}
          >
            UNWRAP DAY {dayNumber} CHOCOLATE 🍫 ✦
          </button>
        </form>
      </div>
    </div>
  );
}
