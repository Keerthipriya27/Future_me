import React, { useEffect, useState } from 'react';
import { BTS_GROUPS } from '../data/btsMembers';

export default function AnimatedBTSBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
        perspective: '1000px',
        opacity: 0.14
      }}
    >
      {/* 3D Parallax Group Banner 1 - Top Left */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '-5%',
          width: '420px',
          height: '280px',
          borderRadius: '24px',
          border: '3px solid #B8955A',
          boxShadow: '0 20px 50px rgba(36,21,15,0.5)',
          overflow: 'hidden',
          transform: `rotateY(${mousePos.x * 0.8}deg) rotateX(${-mousePos.y * 0.8}deg) rotate(-6deg) translateZ(-100px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)',
          animation: 'float3D 14s ease-in-out infinite alternate'
        }}
      >
        <img src={BTS_GROUPS[0].url} alt="BTS 3D BG 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* 3D Parallax Group Banner 2 - Top Right */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '-6%',
          width: '450px',
          height: '300px',
          borderRadius: '24px',
          border: '3px solid #B8955A',
          boxShadow: '0 20px 50px rgba(36,21,15,0.5)',
          overflow: 'hidden',
          transform: `rotateY(${-mousePos.x * 0.7}deg) rotateX(${mousePos.y * 0.7}deg) rotate(7deg) translateZ(-80px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)',
          animation: 'float3DReverse 16s ease-in-out infinite alternate'
        }}
      >
        <img src={BTS_GROUPS[1].url} alt="BTS 3D BG 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* 3D Parallax Group Banner 3 - Middle Left */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '-4%',
          width: '400px',
          height: '260px',
          borderRadius: '24px',
          border: '3px solid #B8955A',
          boxShadow: '0 20px 50px rgba(36,21,15,0.5)',
          overflow: 'hidden',
          transform: `rotateY(${mousePos.x * 0.6}deg) rotateX(${-mousePos.y * 0.6}deg) rotate(5deg) translateZ(-120px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)',
          animation: 'float3D 18s ease-in-out infinite alternate'
        }}
      >
        <img src={BTS_GROUPS[2].url} alt="BTS 3D BG 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* 3D Parallax Group Banner 4 - Bottom Right */}
      <div
        style={{
          position: 'absolute',
          top: '75%',
          right: '-5%',
          width: '460px',
          height: '310px',
          borderRadius: '24px',
          border: '3px solid #B8955A',
          boxShadow: '0 20px 50px rgba(36,21,15,0.5)',
          overflow: 'hidden',
          transform: `rotateY(${-mousePos.x * 0.75}deg) rotateX(${mousePos.y * 0.75}deg) rotate(-8deg) translateZ(-90px)`,
          transition: 'transform 0.2s cubic-bezier(0.1, 0.2, 0.1, 1)',
          animation: 'float3DReverse 15s ease-in-out infinite alternate'
        }}
      >
        <img src={BTS_GROUPS[3].url} alt="BTS 3D BG 4" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      <style>{`
        @keyframes float3D {
          0% { transform: translateY(0px) rotate(-4deg); }
          100% { transform: translateY(-25px) rotate(2deg); }
        }
        @keyframes float3DReverse {
          0% { transform: translateY(0px) rotate(5deg); }
          100% { transform: translateY(25px) rotate(-3deg); }
        }
      `}</style>
    </div>
  );
}
