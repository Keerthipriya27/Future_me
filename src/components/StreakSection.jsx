import React, { useState } from 'react';
import { Flame, Gift, Sparkles, CheckCircle2, RotateCcw, Image as ImageIcon } from 'lucide-react';
import StreakVerificationModal from './StreakVerificationModal';
import GiftRewardModal from './GiftRewardModal';

export default function StreakSection({ streakData, onCheckInWithProof, onResetFresh }) {
  const { count = 0, history = [], lastCheckedIn } = streakData;
  const todayStr = new Date().toISOString().split('T')[0];
  const isCheckedInToday = lastCheckedIn === todayStr;

  const [verificationModalOpen, setVerificationModalOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [activeNoteTooltip, setActiveNoteTooltip] = useState(null);

  // History is array of 30 items for Day 1 to Day 30 (forward order)
  const completedCount = history.filter((h) => h.completed).length;
  const nextPendingDay = history.findIndex((h) => !h.completed) + 1; // 1-indexed (Day 1, Day 2, etc.)

  const handleOpenVerification = () => {
    if (isCheckedInToday) return;
    setVerificationModalOpen(true);
  };

  const handleProofSubmitted = (proofData) => {
    onCheckInWithProof(proofData);
    if (completedCount + 1 >= 30) {
      setTimeout(() => {
        setGiftModalOpen(true);
      }, 500);
    }
  };

  return (
    <section id="streak" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      <div
        className="scrapbook-card"
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF9ED 100%)',
          padding: '44px 36px',
          position: 'relative'
        }}
      >
        {/* Header Title & Streak Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '36px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span className="sticker sticker-gold">
                SECTION 04 · 30-DAY CHOCOLATE STREAK 🍫
              </span>
              {onResetFresh && (
                <button
                  onClick={onResetFresh}
                  style={{
                    background: 'none',
                    border: '1px solid #C8B294',
                    borderRadius: '12px',
                    padding: '2px 10px',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    color: '#7A6658',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                  title="Reset to Fresh Day 0 Start"
                >
                  <RotateCcw size={12} /> START FRESH
                </button>
              )}
            </div>

            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                fontWeight: '900',
                textTransform: 'uppercase',
                color: '#24150F'
              }}
            >
              30 CHOCOLATES TO UNWRAP.
            </h2>
            <p style={{ color: '#7A6658', fontWeight: '500', fontSize: '1.05rem', marginTop: '4px' }}>
              Show up every day, upload your proof, and unwrap chocolates from Day 1 to Day 30 to claim your grand gift! 🎁
            </p>
          </div>

          {/* Dynamic Streak Badge */}
          <div
            style={{
              background: '#F3E8D0',
              border: '1px solid #B8955A',
              boxShadow: '0 12px 30px rgba(36,21,15,0.08)',
              borderRadius: '20px',
              padding: '16px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '16px',
                background: count > 0 ? '#B8955A' : '#C8B294',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#24150F'
              }}
            >
              <Flame size={32} />
            </div>
            <div>
              <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: '900', lineHeight: '1', color: '#24150F' }}>
                {completedCount} / 30
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#7A6658', marginTop: '2px' }}>
                CHOCOLATES UNWRAPPED 🍫
              </div>
            </div>
          </div>
        </div>

        {/* 30-Day Vintage Chocolates Grid (Forward Order: Day 1 -> Day 30) */}
        <div style={{ marginBottom: '40px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#24150F' }}>
              FORWARD JOURNEY: DAY 1 TO DAY 30 (CLICK DAY 30 FOR GIFT 🎁)
            </div>

            <span className="font-handwriting" style={{ fontSize: '1.3rem', color: '#7A6658', fontWeight: '700' }}>
              “One chocolate unwrap at a time.” 🍫
            </span>
          </div>

          {/* 30 Chocolates Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))',
              gap: '14px',
              background: '#FFF9ED',
              border: '1px solid rgba(200, 178, 148, 0.4)',
              borderRadius: '24px',
              padding: '24px'
            }}
          >
            {history.map((dayItem, idx) => {
              const dayNum = idx + 1; // Forward order: 1 to 30
              const isCompleted = dayItem.completed;
              const isGiftDay = dayNum === 30;

              return (
                <div
                  key={idx}
                  onClick={() => {
                    if (isGiftDay && completedCount >= 30) {
                      setGiftModalOpen(true);
                    } else if (isCompleted && dayItem.note) {
                      setActiveNoteTooltip(activeNoteTooltip === dayNum ? null : dayNum);
                    }
                  }}
                  style={{
                    position: 'relative',
                    aspectRatio: '1',
                    borderRadius: '16px',
                    background: isGiftDay
                      ? 'linear-gradient(135deg, #B8955A 0%, #C8B294 100%)'
                      : isCompleted
                      ? '#FFFFFF'
                      : '#F3E8D0',
                    border: isCompleted ? '2px solid #B8955A' : '1px solid #C8B294',
                    boxShadow: isCompleted ? '0 8px 20px rgba(184, 149, 90, 0.3)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                  title={
                    isGiftDay
                      ? '30-DAY GRAND GIFT REWARD 🎁'
                      : `Day ${dayNum}: ${isCompleted ? dayItem.note || 'Unwrapped!' : 'Pending'}`
                  }
                >
                  {isGiftDay ? (
                    <Gift size={28} color="#24150F" />
                  ) : (
                    <span style={{ fontSize: '1.4rem' }}>{isCompleted ? '🍫' : '🟤'}</span>
                  )}

                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: '900',
                      color: '#24150F',
                      marginTop: '2px'
                    }}
                  >
                    {isGiftDay ? 'GIFT 🎁' : `DAY ${dayNum}`}
                  </span>

                  {isCompleted && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: '#B8955A',
                        color: '#24150F',
                        fontSize: '0.65rem',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      ✓
                    </div>
                  )}

                  {/* Note & Proof Tooltip Popover */}
                  {activeNoteTooltip === dayNum && isCompleted && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '105%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '200px',
                        background: '#FFFFFF',
                        border: '2px solid #24150F',
                        boxShadow: '0 12px 30px rgba(36,21,15,0.2)',
                        borderRadius: '12px',
                        padding: '10px',
                        zIndex: 30,
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#24150F', marginBottom: '4px' }}>
                        DAY {dayNum} ACHIEVEMENT:
                      </div>
                      <p style={{ fontSize: '0.8rem', color: '#7A6658', fontWeight: '600', lineHeight: '1.3' }}>
                        "{dayItem.note}"
                      </p>
                      {dayItem.proofUrl && (
                        <img
                          src={dayItem.proofUrl}
                          alt="Proof"
                          style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '6px', marginTop: '6px' }}
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleOpenVerification}
            disabled={isCheckedInToday}
            className="btn-brutal"
            style={{
              fontSize: '1.2rem',
              padding: '18px 44px',
              background: isCheckedInToday ? '#F3E8D0' : '#B8955A',
              color: '#24150F',
              cursor: isCheckedInToday ? 'default' : 'pointer'
            }}
          >
            {isCheckedInToday ? (
              <>
                <CheckCircle2 size={24} /> DAY {completedCount} UNWRAPPED FOR TODAY! 🍫
              </>
            ) : (
              <>
                <Sparkles size={24} /> I SHOWED UP TODAY (UNWRAP DAY {nextPendingDay > 0 ? nextPendingDay : 1} 🍫) →
              </>
            )}
          </button>
        </div>
      </div>

      {/* Verification Modal */}
      <StreakVerificationModal
        isOpen={verificationModalOpen}
        onClose={() => setVerificationModalOpen(false)}
        dayNumber={nextPendingDay > 0 ? nextPendingDay : 1}
        onSubmitProof={handleProofSubmitted}
      />

      {/* Gift Modal */}
      <GiftRewardModal
        isOpen={giftModalOpen}
        onClose={() => setGiftModalOpen(false)}
      />
    </section>
  );
}
