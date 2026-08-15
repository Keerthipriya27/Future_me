import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, X, Volume2, VolumeX, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';
import { BTS_MEMBERS } from '../data/btsMembers';
import BTSMemberAvatar from './BTSMemberAvatar';

// EXACTLY 1 PEACEFUL SONG
const PEACEFUL_SONG = {
  id: 'peaceful1',
  title: '🎵 Peaceful Acoustic Piano Melody',
  url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=peaceful-piano-110241.mp3'
};

export default function FocusModeModal({ isVisible, onClose, todayTask, memberId = 'prabhas' }) {
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [motivationIdx, setMotivationIdx] = useState(0);
  const audioRef = useRef(null);

  const currentMember = BTS_MEMBERS[motivationIdx % BTS_MEMBERS.length];

  // Initialize Single Peaceful Song
  useEffect(() => {
    const newAudio = new Audio(PEACEFUL_SONG.url);
    newAudio.loop = true;
    newAudio.volume = 0.5;
    audioRef.current = newAudio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle Timer Countdown & Automatic Slideshow Rotation of Prabhas & BTS Members
  useEffect(() => {
    let timer = null;
    let rotator = null;

    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);

      rotator = setInterval(() => {
        setMotivationIdx((prev) => (prev + 1) % BTS_MEMBERS.length);
      }, 8000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      pauseSong();
    }

    return () => {
      clearInterval(timer);
      clearInterval(rotator);
    };
  }, [isRunning, timeLeft]);

  // Play Song helper
  const playSong = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsAudioPlaying(true);
      }).catch((err) => {
        console.log('Audio playback info:', err);
      });
    }
  };

  // Pause Song helper
  const pauseSong = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    }
  };

  // Auto-play song when user starts timer sprint
  const handleToggleTimer = () => {
    const nextState = !isRunning;
    setIsRunning(nextState);

    if (nextState) {
      playSong();
    } else {
      pauseSong();
    }
  };

  // Manual Music Toggle Button
  const toggleSongPlayback = () => {
    if (isAudioPlaying) {
      pauseSong();
    } else {
      playSong();
    }
  };

  const handleClose = () => {
    pauseSong();
    setIsRunning(false);
    onClose();
  };

  if (!isVisible) return null;

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'linear-gradient(180deg, #FFF9ED 0%, #F3E8D0 100%)',
        color: '#24150F',
        zIndex: 300,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '90px 24px 40px 24px',
        textAlign: 'center',
        overflowY: 'auto'
      }}
    >
      {/* Top Controls Bar */}
      <div
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          zIndex: 310
        }}
      >
        {/* Peaceful Song Music Control */}
        <button
          onClick={toggleSongPlayback}
          style={{
            background: isAudioPlaying ? '#B8955A' : '#FFFFFF',
            color: '#24150F',
            border: '2px solid #24150F',
            borderRadius: '12px',
            padding: '10px 18px',
            fontSize: '0.85rem',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '3px 3px 0px #24150F'
          }}
        >
          {isAudioPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>{isAudioPlaying ? 'PLAYING PEACEFUL SONG 🎶' : 'PLAY MUSIC'}</span>
        </button>

        <button
          onClick={handleClose}
          style={{
            background: '#FFFFFF',
            color: '#24150F',
            border: '2px solid #24150F',
            borderRadius: '12px',
            padding: '10px',
            cursor: 'pointer',
            boxShadow: '3px 3px 0px #24150F'
          }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Focus Room Content — 100% UN-CROPPED & VISIBLE */}
      <div style={{ maxWidth: '620px', width: '100%', margin: '0 auto' }}>
        {/* Main Headline */}
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2rem, 5vw, 2.6rem)',
            fontWeight: '900',
            marginBottom: '12px',
            color: '#24150F',
            lineHeight: '1.2'
          }}
        >
          “ONE TASK. ONE MOMENT. JUST START.”
        </h2>

        <p style={{ color: '#7A6658', fontSize: '1.15rem', fontWeight: '600', marginBottom: '32px' }}>
          {todayTask || 'Focusing on my daily step for Future Me'}
        </p>

        {/* GIANT COUNTDOWN TIMER */}
        <div
          className="font-serif"
          style={{
            fontSize: 'clamp(5.5rem, 16vw, 8.5rem)',
            fontWeight: '900',
            lineHeight: '1',
            marginBottom: '32px',
            letterSpacing: '-0.05em',
            color: '#24150F'
          }}
        >
          {formatTime(timeLeft)}
        </div>

        {/* Sprint Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '40px' }}>
          <button
            onClick={handleToggleTimer}
            className="btn-brutal"
            style={{
              padding: '18px 46px',
              fontSize: '1.3rem',
              background: '#B8955A',
              color: '#24150F'
            }}
          >
            {isRunning ? <Pause size={24} /> : <Play size={24} />}
            {isRunning ? 'PAUSE SPRINT' : 'START FOCUS SPRINT ▶'}
          </button>

          <button
            onClick={() => {
              setIsRunning(false);
              pauseSong();
              setTimeLeft(900);
            }}
            className="btn-brutal btn-brutal-secondary"
            style={{ padding: '18px 22px' }}
          >
            <RotateCcw size={22} />
          </button>
        </div>

        {/* LIVE ROTATING MOTIVATION COMPANION CARD */}
        <div
          style={{
            background: '#FFFFFF',
            border: '2px solid #24150F',
            boxShadow: '4px 4px 0px #24150F',
            borderRadius: '20px',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            textAlign: 'left',
            position: 'relative',
            overflow: 'hidden',
            marginBottom: '20px'
          }}
        >
          <button
            onClick={() => setMotivationIdx((prev) => (prev - 1 + BTS_MEMBERS.length) % BTS_MEMBERS.length)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#7A6658',
              padding: '4px'
            }}
            title="Previous Motivation Companion"
          >
            <ChevronLeft size={22} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexGrow: 1 }}>
            <BTSMemberAvatar memberId={currentMember.id} size={85} variant="polaroid" showBadge={false} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span className="sticker sticker-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                  {isRunning ? 'LIVE ROTATING MOTIVATION ✦' : 'MOTIVATION COMPANION'}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#24150F' }}>
                  {currentMember.name}
                </span>
              </div>

              <div className="font-serif" style={{ fontSize: '1.15rem', color: '#24150F', fontWeight: '800', marginBottom: '4px' }}>
                “{currentMember.quote}”
              </div>

              <div style={{ fontSize: '0.85rem', color: '#7A6658', fontWeight: '500' }}>
                {currentMember.longQuote}
              </div>
            </div>
          </div>

          <button
            onClick={() => setMotivationIdx((prev) => (prev + 1) % BTS_MEMBERS.length)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#7A6658',
              padding: '4px'
            }}
            title="Next Motivation Companion"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
