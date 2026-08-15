import React, { useState } from 'react';
import { Music, Play, Pause, CheckCircle2, Sparkles, Heart, Volume2, Smile, Droplets, BookOpen, Wind } from 'lucide-react';
import ThreeDCardTilt from './ThreeDCardTilt';
import BTSMemberAvatar from './BTSMemberAvatar';
import { USER_PROFILE } from '../data/userProfile';
import { triggerLavenderConfetti } from '../utils/confetti';

const JAM_SOUNDS = [
  { id: 'piano', label: '🎹 Soft Piano Chord', freq: 523.25 }, // C5
  { id: 'guitar', label: '🎸 Gentle Acoustic Note', freq: 659.25 }, // E5
  { id: 'chime', label: '✨ Warm Chime', freq: 783.99 }, // G5
  { id: 'synth', label: '🌌 Chill Ambient Pad', freq: 440.00 } // A4
];

const DAILY_ACTIVITIES = [
  { id: 'water', label: '💧 Hydrate & Stretch', duration: '2 min', icon: Droplets },
  { id: 'read', label: '📖 Read 1 Inspiring Page', duration: '5 min', icon: BookOpen },
  { id: 'breathe', label: '🧘 Deep Breathing Reset', duration: '3 min', icon: Wind },
  { id: 'smile', label: '😊 1-Minute Smile & Gratitude', duration: '1 min', icon: Smile }
];

export default function DailyJamActivityHub() {
  const [activePad, setActivePad] = useState(null);
  const [completedActivities, setCompletedActivities] = useState({});

  // Play Web Audio Synth Sound Pad
  const playJamSound = (freq, id) => {
    setActivePad(id);
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {
      console.log('Audio pad error:', e);
    }

    setTimeout(() => setActivePad(null), 400);
  };

  const toggleActivity = (id) => {
    const nextState = !completedActivities[id];
    setCompletedActivities((prev) => ({ ...prev, [id]: nextState }));
    if (nextState) triggerLavenderConfetti();
  };

  return (
    <div
      className="scrapbook-card"
      style={{
        background: '#FFFFFF',
        padding: '36px 28px',
        position: 'relative',
        borderColor: '#24150F',
        marginBottom: '40px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span className="sticker sticker-gold" style={{ marginBottom: '8px', display: 'inline-block' }}>
            DAILY JAM SESSION & MINDFUL HUB 🎸
          </span>
          <h3 className="font-serif" style={{ fontSize: '1.8rem', fontWeight: '900', color: '#24150F' }}>
            YOUR DAILY CREATIVE JAM & MICRO-ACTIVITIES
          </h3>
        </div>

        {/* Step 04 Companion Avatars: Keerthi & V */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#F3E8D0', padding: '6px 14px', borderRadius: '30px', border: '2px solid #24150F' }}>
          <div style={{ width: '38px', height: '38px', borderRadius: '50%', border: '2px solid #24150F', overflow: 'hidden' }}>
            <img src={USER_PROFILE.photoProgress} alt="Keerthi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <BTSMemberAvatar memberId="v" size={38} variant="circle" showBadge={false} />
          <span className="font-serif" style={{ fontSize: '0.85rem', fontWeight: '900', color: '#24150F' }}>
            KEERTHI & V JAM ✦
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
        {/* LEFT COLUMN: INTERACTIVE DAILY JAM SOUND PADS */}
        <div
          style={{
            background: '#FFF9ED',
            border: '2px solid #24150F',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: '4px 4px 0px #24150F'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: '#24150F' }}>
            <Music size={20} color="#B8955A" />
            <h4 className="font-serif" style={{ fontSize: '1.25rem', fontWeight: '900' }}>
              DAILY JAMMING PADS 🎶
            </h4>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#7A6658', fontWeight: '600', marginBottom: '16px' }}>
            Tap the pads to create your own instant 30-second focus mood chime!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {JAM_SOUNDS.map((pad) => {
              const isActive = activePad === pad.id;
              return (
                <button
                  key={pad.id}
                  onClick={() => playJamSound(pad.freq, pad.id)}
                  style={{
                    padding: '16px 12px',
                    border: '2px solid #24150F',
                    borderRadius: '16px',
                    fontWeight: '800',
                    fontSize: '0.85rem',
                    background: isActive ? '#B8955A' : '#FFFFFF',
                    color: '#24150F',
                    cursor: 'pointer',
                    boxShadow: isActive ? '1px 1px 0px #24150F' : '3px 3px 0px #24150F',
                    transform: isActive ? 'scale(0.96)' : 'scale(1)',
                    transition: 'all 0.15s ease',
                    textAlign: 'center'
                  }}
                >
                  {pad.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: DAILY SMALL MINDFUL ACTIVITIES TRACKER */}
        <div
          style={{
            background: '#FFF9ED',
            border: '2px solid #24150F',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: '4px 4px 0px #24150F'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: '#24150F' }}>
            <Sparkles size={20} color="#B8955A" />
            <h4 className="font-serif" style={{ fontSize: '1.25rem', fontWeight: '900' }}>
              DAILY MICRO-ACTIVITIES 🎯
            </h4>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#7A6658', fontWeight: '600', marginBottom: '16px' }}>
            Quick 2-minute daily self-care habits for your body & mindset.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {DAILY_ACTIVITIES.map((act) => {
              const isDone = !!completedActivities[act.id];
              const Icon = act.icon;
              return (
                <div
                  key={act.id}
                  onClick={() => toggleActivity(act.id)}
                  style={{
                    padding: '12px 16px',
                    border: '2px solid #24150F',
                    borderRadius: '14px',
                    background: isDone ? '#F3E8D0' : '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease',
                    boxShadow: '2px 2px 0px #24150F'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Icon size={18} color={isDone ? '#B8955A' : '#24150F'} />
                    <div>
                      <div
                        style={{
                          fontWeight: '800',
                          fontSize: '0.9rem',
                          color: '#24150F',
                          textDecoration: isDone ? 'line-through' : 'none'
                        }}
                      >
                        {act.label}
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#7A6658' }}>
                        {act.duration}
                      </div>
                    </div>
                  </div>

                  <CheckCircle2 size={20} color={isDone ? '#B8955A' : '#C8B294'} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
