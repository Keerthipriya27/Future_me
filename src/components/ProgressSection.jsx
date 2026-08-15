import React from 'react';
import { Award, Flame, CheckSquare, Clock, Heart, TrendingUp } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import ThreeDCardTilt from './ThreeDCardTilt';
import BTSMemberAvatar from './BTSMemberAvatar';
import DailyJamActivityHub from './DailyJamActivityHub';

export default function ProgressSection({ goals = [], streak = { count: 0 }, stats = { focusSessionsCompleted: 0 }, countdown }) {
  const completedGoals = goals.filter((g) => g.completed).length;
  const totalGoals = goals.length;
  const goalProgressPercent = totalGoals > 0 ? (completedGoals / totalGoals) * 50 : 0;
  const streakProgressPercent = Math.min(30, (streak.count / 30) * 30);
  const focusProgressPercent = Math.min(20, ((stats.focusSessionsCompleted || 0) / 20) * 20);

  const overallProgressPercent = Math.min(100, Math.round(goalProgressPercent + streakProgressPercent + focusProgressPercent));

  const statItems = [
    { label: 'GOALS COMPLETED', value: `${completedGoals} / ${totalGoals}`, icon: Award, color: '#24150F', bg: '#F3E8D0' },
    { label: 'CURRENT STREAK', value: `${streak.count} DAYS`, icon: Flame, color: '#24150F', bg: '#E5D7C2' },
    { label: 'FOCUS SESSIONS', value: `${stats.focusSessionsCompleted || 0}`, icon: Clock, color: '#24150F', bg: '#C8B294' },
    { label: 'OVERALL PROGRESS', value: `${overallProgressPercent}%`, icon: TrendingUp, color: '#24150F', bg: '#B8955A' }
  ];

  return (
    <section id="progress" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      {/* Section Title */}
      <div style={{ marginBottom: '32px' }}>
        <span className="sticker sticker-gold" style={{ marginBottom: '8px', display: 'inline-block' }}>
          JOURNEY ANALYTICS 📖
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
          LOOK HOW FAR YOU’VE COME.
        </h2>
        <p style={{ color: '#7A6658', fontWeight: '500', fontSize: '1.05rem' }}>
          Every completed sprint, achieved goal, and sealed letter builds the bridge to your future.
        </p>
      </div>

      {/* 4 Stat Badges Grid in 3D Card Tilt (100% REAL-TIME DYNAMIC COMPUTED) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}
      >
        {statItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <ThreeDCardTilt key={idx} maxTilt={12} depth={15}>
              <div
                className="scrapbook-card"
                style={{
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  borderColor: '#24150F',
                  height: '100%'
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    background: item.bg,
                    border: '2px solid #24150F',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Icon size={26} color="#24150F" />
                </div>

                <div>
                  <div className="font-serif" style={{ fontSize: '1.6rem', fontWeight: '900', lineHeight: '1', color: '#24150F' }}>
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#7A6658', marginTop: '4px' }}>
                    {item.label}
                  </div>
                </div>
              </div>
            </ThreeDCardTilt>
          );
        })}
      </div>

      {/* USEFUL INTERACTIVE DAILY JAM SESSION & MICRO-ACTIVITIES HUB */}
      <ThreeDCardTilt maxTilt={8} depth={25}>
        <DailyJamActivityHub />
      </ThreeDCardTilt>

      {/* Timeline Journey Badges featuring Keerthi & V */}
      <ThreeDCardTilt maxTilt={8} depth={20}>
        <div
          className="scrapbook-card"
          style={{
            background: '#FFFFFF',
            padding: '32px 28px',
            position: 'relative',
            borderColor: '#24150F'
          }}
        >
          <h4 className="font-serif" style={{ fontSize: '1.35rem', fontWeight: '900', marginBottom: '20px', color: '#24150F' }}>
            THE JOURNEY TIMELINE
          </h4>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '16px'
            }}
          >
            <div style={{ background: '#FFF9ED', border: '2px solid #24150F', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
              <span className="sticker sticker-aged" style={{ marginBottom: '6px' }}>STEP 01</span>
              <div className="font-serif" style={{ fontSize: '1.1rem', fontWeight: '900', color: '#24150F' }}>STARTED</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#7A6658' }}>Took the first step</div>
            </div>

            <div style={{ background: '#FFF9ED', border: '2px solid #24150F', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
              <span className="sticker sticker-gold" style={{ marginBottom: '6px' }}>STEP 02</span>
              <div className="font-serif" style={{ fontSize: '1.1rem', fontWeight: '900', color: '#24150F' }}>SHOWED UP</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#7A6658' }}>Built the streak ({streak.count}d)</div>
            </div>

            <div style={{ background: '#FFF9ED', border: '2px solid #24150F', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
              <span className="sticker sticker-dark" style={{ marginBottom: '6px' }}>STEP 03</span>
              <div className="font-serif" style={{ fontSize: '1.1rem', fontWeight: '900', color: '#24150F' }}>KEPT GOING</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#7A6658' }}>{completedGoals} Goals Achieved</div>
            </div>

            <div
              style={{
                background: '#F3E8D0',
                border: '2px solid #24150F',
                borderRadius: '12px',
                padding: '14px',
                textAlign: 'center',
                boxShadow: '3px 3px 0px #24150F',
                position: 'relative'
              }}
            >
              <span className="sticker" style={{ background: '#B8955A', color: '#24150F', marginBottom: '6px' }}>STEP 04</span>
              
              {/* Keerthi Avatar & V Avatar */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '4px auto 8px auto' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    border: '2px solid #24150F',
                    overflow: 'hidden'
                  }}
                >
                  <img src={USER_PROFILE.photoProgress} alt="Becoming Keerthi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <BTSMemberAvatar memberId="v" size={46} variant="circle" showBadge={false} />
              </div>

              <div className="font-serif" style={{ fontSize: '1.1rem', fontWeight: '900', color: '#24150F' }}>BECOMING ✦</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#24150F' }}>Future self in action</div>
            </div>
          </div>
        </div>
      </ThreeDCardTilt>
    </section>
  );
}
