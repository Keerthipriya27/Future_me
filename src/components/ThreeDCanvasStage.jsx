import React, { useEffect, useState, useRef } from 'react';
import { BTS_MEMBERS, BTS_GROUPS } from '../data/btsMembers';
import { USER_PROFILE } from '../data/userProfile';

export default function ThreeDCanvasStage() {
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMouse({ x, y });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
        perspective: '1200px',
        transformStyle: 'preserve-3d'
      }}
    >
      {/* 3D Floating BTS Photo Objects in Spatial Z-Depth */}
      {/* Object 1: RM Photo Floating in Left Depth */}
      <div
        style={{
          position: 'absolute',
          top: `${15 + scrollY * 0.04}%`,
          left: '3%',
          width: '140px',
          height: '170px',
          background: '#FFF9ED',
          border: '2px solid #B8955A',
          boxShadow: '0 20px 40px rgba(36,21,15,0.25)',
          borderRadius: '12px',
          padding: '6px',
          opacity: 0.22,
          transform: `rotateY(${mouse.x * 0.9}deg) rotateX(${-mouse.y * 0.9}deg) rotate(-8deg) translateZ(80px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)'
        }}
      >
        <img src={BTS_MEMBERS[0].photoUrl} alt="RM 3D Floating" style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '6px' }} />
        <div style={{ fontSize: '0.65rem', fontWeight: '900', textAlign: 'center', color: '#24150F', marginTop: '4px' }}>
          RM ✦ 3D FOCUS
        </div>
      </div>

      {/* Object 2: SUGA Photo Floating in Right Depth */}
      <div
        style={{
          position: 'absolute',
          top: `${35 + scrollY * 0.03}%`,
          right: '4%',
          width: '150px',
          height: '180px',
          background: '#FFF9ED',
          border: '2px solid #B8955A',
          boxShadow: '0 20px 40px rgba(36,21,15,0.25)',
          borderRadius: '12px',
          padding: '6px',
          opacity: 0.22,
          transform: `rotateY(${-mouse.x * 0.8}deg) rotateX(${mouse.y * 0.8}deg) rotate(10deg) translateZ(100px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)'
        }}
      >
        <img src={BTS_MEMBERS[2].photoUrl} alt="SUGA 3D Floating" style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '6px' }} />
        <div style={{ fontSize: '0.65rem', fontWeight: '900', textAlign: 'center', color: '#24150F', marginTop: '4px' }}>
          SUGA ✦ 3D FLAME
        </div>
      </div>

      {/* Object 3: V Photo Floating in Deep Mid Stage */}
      <div
        style={{
          position: 'absolute',
          top: `${60 - scrollY * 0.02}%`,
          left: '2%',
          width: '160px',
          height: '190px',
          background: '#FFF9ED',
          border: '2px solid #B8955A',
          boxShadow: '0 20px 40px rgba(36,21,15,0.25)',
          borderRadius: '12px',
          padding: '6px',
          opacity: 0.22,
          transform: `rotateY(${mouse.x * 0.7}deg) rotateX(${-mouse.y * 0.7}deg) rotate(-5deg) translateZ(60px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)'
        }}
      >
        <img src={BTS_MEMBERS[5].photoUrl} alt="V 3D Floating" style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }} />
        <div style={{ fontSize: '0.65rem', fontWeight: '900', textAlign: 'center', color: '#24150F', marginTop: '4px' }}>
          V ✦ 3D SOUL
        </div>
      </div>

      {/* Object 4: BTS Group Billboard Floating in Background Depth */}
      <div
        style={{
          position: 'absolute',
          top: `${75 - scrollY * 0.015}%`,
          right: '2%',
          width: '320px',
          height: '200px',
          background: '#FFF9ED',
          border: '3px solid #B8955A',
          boxShadow: '0 30px 60px rgba(36,21,15,0.3)',
          borderRadius: '16px',
          padding: '8px',
          opacity: 0.2,
          transform: `rotateY(${-mouse.x * 0.6}deg) rotateX(${mouse.y * 0.6}deg) rotate(6deg) translateZ(-50px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)'
        }}
      >
        <img src={BTS_GROUPS[1].url} alt="BTS Group 3D Stage" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '10px' }} />
        <div style={{ fontSize: '0.75rem', fontWeight: '900', textAlign: 'center', color: '#24150F', marginTop: '4px' }}>
          BTS ✦ ETERNAL YOUTH 3D STAGE
        </div>
      </div>
    </div>
  );
}
