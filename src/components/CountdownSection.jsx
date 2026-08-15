import React, { useState, useEffect } from 'react';
import { Calendar, Edit2, Sparkles, Clock } from 'lucide-react';

export default function CountdownSection({ countdownData, onSaveCountdown }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState(countdownData.eventTitle || 'UNTIL I BECOME A LITTLE CLOSER TO HER');
  const [targetDate, setTargetDate] = useState(countdownData.targetDate || '2027-01-01');

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveCountdown({ eventTitle, targetDate });
    setModalOpen(false);
  };

  return (
    <section id="countdown" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      <div
        className="scrapbook-card tilt-left"
        style={{
          background: '#FFFFFF',
          padding: '44px 32px',
          textAlign: 'center',
          position: 'relative',
          border: '3px solid #24150F',
          boxShadow: '8px 8px 0px #24150F'
        }}
      >
        <div className="tape-strip" />
        <div className="tape-strip tape-strip-right" />

        {/* Sticker */}
        <div style={{ display: 'inline-block', marginBottom: '16px' }}>
          <span className="sticker sticker-gold">SECTION 03 · FUTURE MILESTONE ⏳</span>
        </div>

        {/* GIANT EDITORIAL NUMBER */}
        <div
          className="font-serif"
          style={{
            fontSize: 'clamp(5rem, 16vw, 10rem)',
            fontWeight: '900',
            lineHeight: '0.85',
            color: '#24150F',
            marginBottom: '16px',
            letterSpacing: '-0.05em'
          }}
        >
          {timeLeft.days}
        </div>

        {/* Headline phrasing: 247 DAYS UNTIL I BECOME A LITTLE CLOSER TO HER */}
        <h3
          className="font-serif"
          style={{
            fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
            fontWeight: '900',
            color: '#B8955A',
            textTransform: 'uppercase',
            marginBottom: '32px',
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap'
          }}
        >
          DAYS {eventTitle} ✦
          <button
            onClick={() => setModalOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#24150F',
              padding: '4px'
            }}
            title="Edit Target Date"
          >
            <Edit2 size={20} />
          </button>
        </h3>

        {/* Sub-counters: Hours / Minutes / Seconds */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            maxWidth: '520px',
            margin: '0 auto'
          }}
        >
          <div
            style={{
              background: '#FFF9ED',
              border: '2px solid #24150F',
              boxShadow: '3px 3px 0px #24150F',
              borderRadius: '12px',
              padding: '14px 8px'
            }}
          >
            <div className="font-serif" style={{ fontSize: '2rem', fontWeight: '900', color: '#24150F' }}>
              {timeLeft.hours.toString().padStart(2, '0')}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#7A6658' }}>HOURS</div>
          </div>

          <div
            style={{
              background: '#FFF9ED',
              border: '2px solid #24150F',
              boxShadow: '3px 3px 0px #24150F',
              borderRadius: '12px',
              padding: '14px 8px'
            }}
          >
            <div className="font-serif" style={{ fontSize: '2rem', fontWeight: '900', color: '#24150F' }}>
              {timeLeft.minutes.toString().padStart(2, '0')}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#7A6658' }}>MINUTES</div>
          </div>

          <div
            style={{
              background: '#FFF9ED',
              border: '2px solid #24150F',
              boxShadow: '3px 3px 0px #24150F',
              borderRadius: '12px',
              padding: '14px 8px'
            }}
          >
            <div className="font-serif" style={{ fontSize: '2rem', fontWeight: '900', color: '#24150F' }}>
              {timeLeft.seconds.toString().padStart(2, '0')}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: '900', color: '#7A6658' }}>SECONDS</div>
          </div>
        </div>
      </div>

      {/* Date Picker Modal */}
      {modalOpen && (
        <div className="modal-backdrop">
          <div className="scrapbook-card" style={{ maxWidth: '420px', width: '100%', borderColor: '#24150F' }}>
            <div className="tape-strip" />
            <h3 className="font-serif" style={{ fontSize: '1.5rem', fontWeight: '900', marginBottom: '16px', color: '#24150F' }}>
              SET TARGET MILESTONE ⏳
            </h3>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontWeight: '900', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
                  PHRASE / EVENT TITLE
                </label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #24150F',
                    borderRadius: '10px',
                    fontWeight: '700',
                    background: '#FFF9ED'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontWeight: '900', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
                  TARGET DATE
                </label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #24150F',
                    borderRadius: '10px',
                    fontWeight: '700',
                    background: '#FFF9ED'
                  }}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-brutal btn-brutal-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  CANCEL
                </button>
                <button type="submit" className="btn-brutal" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                  UPDATE COUNTDOWN ✦
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
