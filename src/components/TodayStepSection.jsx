import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, CheckCircle, Sparkles, Clock } from 'lucide-react';
import { triggerLavenderConfetti } from '../utils/confetti';
import ThreeDCardTilt from './ThreeDCardTilt';
import BTSMemberAvatar from './BTSMemberAvatar';

export default function TodayStepSection({ todayStep, onUpdateTask, onActionTrigger }) {
  const [taskText, setTaskText] = useState(todayStep.task || '');
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(todayStep.timerSeconds || 900);
  const [isCompleted, setIsCompleted] = useState(todayStep.completed || false);

  useEffect(() => {
    let timer = null;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setIsCompleted(true);
      onUpdateTask({ task: taskText, completed: true });
      triggerLavenderConfetti();
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  const handleStartSprint = () => {
    if (!taskText.trim()) return;
    onUpdateTask({ task: taskText, completed: false });
    onActionTrigger(() => {
      setIsTimerRunning(true);
    });
  };

  const handleToggleComplete = () => {
    const nextCompleted = !isCompleted;
    setIsCompleted(nextCompleted);
    onUpdateTask({ task: taskText, completed: nextCompleted });
    if (nextCompleted) {
      triggerLavenderConfetti();
      onActionTrigger();
    }
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(900);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="today" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      <ThreeDCardTilt maxTilt={10} depth={30}>
        <div
          className="scrapbook-card"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF9ED 100%)',
            border: '3px solid #24150F',
            boxShadow: '0 20px 45px rgba(36,21,15,0.12), 4px 4px 0px #24150F',
            padding: '44px 36px',
            position: 'relative'
          }}
        >
          {/* Section Sticker & BTS Companion */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span className="sticker sticker-gold" style={{ fontSize: '0.85rem' }}>
              SECTION 02 · JOURNAL ACTION 🌱
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="font-handwriting" style={{ fontSize: '1.25rem', color: '#7A6658', fontWeight: '700' }}>
                j-hope's daily push ✦
              </span>
              <BTSMemberAvatar memberId="jhope" size={60} variant="polaroid" showBadge={false} />
            </div>
          </div>

          {/* Big Question Heading */}
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: '900',
              lineHeight: '1.1',
              color: '#24150F',
              marginBottom: '12px'
            }}
          >
            “What will future-you thank you for?”
          </h2>

          <p style={{ color: '#7A6658', fontSize: '1.1rem', fontWeight: '500', marginBottom: '28px' }}>
            Write down your one non-negotiable step for today, then press the button and begin.
          </p>

          {/* Input Field & HUGE "DO IT ANYWAY →" Button */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '36px' }}>
            <input
              type="text"
              placeholder="e.g. Write 500 words for my project, complete 15m focus sprint..."
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              style={{
                width: '100%',
                padding: '18px 22px',
                fontSize: '1.2rem',
                fontWeight: '600',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                border: '2px solid #24150F',
                borderRadius: '14px',
                boxShadow: '3px 3px 0px #24150F',
                background: '#FFFFFF',
                color: '#24150F'
              }}
            />

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={handleStartSprint}
                className="btn-brutal"
                style={{
                  fontSize: '1.35rem',
                  padding: '20px 44px',
                  borderRadius: '16px',
                  border: '3px solid #24150F',
                  boxShadow: '4px 4px 0px #24150F',
                  letterSpacing: '0.02em',
                  flexGrow: 1,
                  fontFamily: 'Playfair Display, Georgia, serif',
                  background: '#B8955A',
                  color: '#24150F'
                }}
              >
                DO IT ANYWAY →
              </button>

              {isCompleted && (
                <span
                  style={{
                    background: '#F3E8D0',
                    border: '2px solid #24150F',
                    boxShadow: '3px 3px 0px #24150F',
                    padding: '12px 24px',
                    borderRadius: '14px',
                    fontWeight: '900',
                    color: '#24150F',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '1.05rem',
                    fontFamily: 'Playfair Display, Georgia, serif'
                  }}
                >
                  <CheckCircle size={22} /> COMPLETED TODAY! ✦
                </span>
              )}
            </div>
          </div>

          {/* 15-Minute Sprint Timer Box */}
          <div
            style={{
              background: '#FFFFFF',
              border: '2px solid #24150F',
              boxShadow: '3px 3px 0px #24150F',
              borderRadius: '16px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '14px',
                  background: '#F3E8D0',
                  border: '2px solid #24150F',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Clock size={30} color="#24150F" />
              </div>

              <div>
                <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: '900', lineHeight: '1', color: '#24150F' }}>
                  {formatTime(timeLeft)}
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#7A6658', marginTop: '2px' }}>
                  15-MINUTE QUICK FOCUS SPRINT
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="btn-brutal"
                style={{ padding: '12px 20px', fontSize: '0.95rem' }}
              >
                {isTimerRunning ? <Pause size={18} /> : <Play size={18} />}
                {isTimerRunning ? 'PAUSE' : 'START TIMER'}
              </button>

              <button
                onClick={handleResetTimer}
                className="btn-brutal btn-brutal-secondary"
                style={{ padding: '12px 16px', fontSize: '0.95rem' }}
                title="Reset Timer"
              >
                <RotateCcw size={18} />
              </button>

              <button
                onClick={handleToggleComplete}
                className="btn-brutal"
                style={{
                  padding: '12px 20px',
                  fontSize: '0.95rem',
                  background: isCompleted ? '#F3E8D0' : '#FFF9ED'
                }}
              >
                {isCompleted ? 'UNMARK' : 'DONE 🌱'}
              </button>
            </div>
          </div>
        </div>
      </ThreeDCardTilt>
    </section>
  );
}
