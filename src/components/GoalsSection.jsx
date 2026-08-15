import React, { useState } from 'react';
import { Plus, Check, Trash2, Calendar, Target, Award, Sparkles, X } from 'lucide-react';
import { triggerLavenderConfetti } from '../utils/confetti';
import ThreeDCardTilt from './ThreeDCardTilt';
import BTSMemberAvatar from './BTSMemberAvatar';

export default function GoalsSection({ goals, onAddGoal, onToggleGoal, onDeleteGoal }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal Growth');
  const [targetDate, setTargetDate] = useState('');

  const categories = [
    'Personal Growth',
    'Skill & Career',
    'Health & Mindset',
    'Creative & Arts',
    'Financial Freedom'
  ];

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddGoal({
      title: title.trim(),
      category,
      targetDate: targetDate || '2026-12-31',
      progress: 0,
      completed: false,
      color: '#C8B294'
    });

    triggerLavenderConfetti();
    setTitle('');
    setModalOpen(false);
  };

  return (
    <section id="goals" style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 20px' }}>
      {/* Section Header with Prabhas & BTS Companions */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div>
            <div className="sticker sticker-gold" style={{ marginBottom: '8px' }}>
              SECTION 01 🎯
            </div>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                color: '#24150F'
              }}
            >
              THINGS I’M BUILDING
            </h2>
          </div>

          {/* Prabhas & BTS Companion Avatars */}
          <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BTSMemberAvatar memberId="prabhas" size={70} variant="polaroid" showBadge={false} />
            <BTSMemberAvatar memberId="jin" size={70} variant="polaroid" showBadge={false} />
          </div>
        </div>

        <button onClick={() => setModalOpen(true)} className="btn-brutal" style={{ fontSize: '0.95rem' }}>
          <Plus size={18} /> ADD GOAL
        </button>
      </div>

      <p style={{ color: '#7A6658', fontWeight: '500', fontSize: '1.05rem', marginBottom: '32px' }}>
        Write down what future-you will achieve. Check them off as you bring them to life.
      </p>

      {/* Goals Pinboard Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '28px'
        }}
      >
        {goals.map((goal) => (
          <ThreeDCardTilt key={goal.id} maxTilt={10} depth={20}>
            <div
              className={`scrapbook-card ${goal.completed ? 'scrapbook-card-dark' : ''}`}
              style={{
                background: goal.completed ? '#24150F' : '#FFFFFF',
                borderColor: '#24150F',
                boxShadow: '0 15px 35px rgba(36,21,15,0.1), 3px 3px 0px #24150F',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span
                    className="sticker"
                    style={{
                      background: goal.completed ? '#B8955A' : '#F3E8D0',
                      color: '#24150F'
                    }}
                  >
                    {goal.category}
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: goal.completed ? '#C8B294' : '#7A6658',
                        cursor: 'pointer',
                        padding: '4px'
                      }}
                      title="Delete Goal"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h3
                  className="font-serif"
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: '800',
                    lineHeight: '1.25',
                    marginBottom: '12px',
                    color: goal.completed ? '#FFF9ED' : '#24150F',
                    textDecoration: goal.completed ? 'line-through' : 'none'
                  }}
                >
                  {goal.title}
                </h3>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem',
                    color: goal.completed ? '#C8B294' : '#7A6658',
                    fontWeight: '700',
                    marginBottom: '20px'
                  }}
                >
                  <Calendar size={15} />
                  <span>Target: {goal.targetDate}</span>
                </div>
              </div>

              {/* Progress Bar & Toggle Action */}
              <div>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: '800', marginBottom: '6px', color: goal.completed ? '#FFF9ED' : '#24150F' }}>
                    <span>PROGRESS</span>
                    <span>{goal.completed ? '100%' : `${goal.progress || 0}%`}</span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: '10px',
                      background: goal.completed ? '#3A2117' : '#F3E8D0',
                      borderRadius: '10px',
                      border: '1px solid #24150F',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: goal.completed ? '100%' : `${goal.progress || 0}%`,
                        height: '100%',
                        background: '#B8955A',
                        transition: 'width 0.4s ease'
                      }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => onToggleGoal(goal.id)}
                  className="btn-brutal"
                  style={{
                    width: '100%',
                    padding: '12px',
                    fontSize: '0.95rem',
                    background: goal.completed ? '#B8955A' : '#FFF9ED',
                    color: '#24150F'
                  }}
                >
                  {goal.completed ? (
                    <>
                      <Check size={18} /> COMPLETED ✦
                    </>
                  ) : (
                    'MARK AS ACHIEVED 🌱'
                  )}
                </button>
              </div>
            </div>
          </ThreeDCardTilt>
        ))}
      </div>

      {/* Add Goal Modal */}
      {modalOpen && (
        <div className="modal-backdrop">
          <div
            className="scrapbook-card"
            style={{
              maxWidth: '500px',
              width: '100%',
              background: '#FFF9ED',
              borderColor: '#24150F',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setModalOpen(false)}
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

            <h3 className="font-serif" style={{ fontSize: '1.8rem', fontWeight: '900', color: '#24150F', marginBottom: '8px' }}>
              ADD A NEW GOAL 🎯
            </h3>
            <p style={{ color: '#7A6658', fontSize: '0.95rem', fontWeight: '500', marginBottom: '24px' }}>
              What milestone are you taking aim at today?
            </p>

            <form onSubmit={handleAddSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
                  GOAL TITLE
                </label>
                <input
                  type="text"
                  placeholder="e.g. Master Full-Stack Web Development"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #24150F',
                    borderRadius: '10px',
                    fontWeight: '700',
                    fontSize: '1rem'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
                  CATEGORY
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #24150F',
                    borderRadius: '10px',
                    fontWeight: '700',
                    fontSize: '1rem',
                    background: '#FFFFFF'
                  }}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontWeight: '800', fontSize: '0.85rem', marginBottom: '6px', color: '#24150F' }}>
                  TARGET DATE
                </label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #24150F',
                    borderRadius: '10px',
                    fontWeight: '700',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <button type="submit" className="btn-brutal" style={{ width: '100%', padding: '14px', fontSize: '1.05rem' }}>
                SAVE GOAL TO PINBOARD 📌
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
