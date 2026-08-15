import React, { useEffect, useState } from 'react';
import { getRandomMember } from '../data/btsMembers';
import BTSMemberAvatar from './BTSMemberAvatar';
import { Sparkles } from 'lucide-react';

export default function LoadingOverlay({ isVisible, onClose }) {
  const [member, setMember] = useState(getRandomMember());

  useEffect(() => {
    if (isVisible) {
      setMember(getRandomMember());
      const timer = setTimeout(() => {
        onClose();
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(43, 39, 35, 0.45)',
        backdropFilter: 'blur(6px)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        className="scrapbook-card"
        style={{
          background: '#FFFFFF',
          border: '3px solid #2B2723',
          boxShadow: '6px 6px 0px #2B2723',
          borderRadius: '18px',
          maxWidth: '400px',
          width: '100%',
          textAlign: 'center',
          padding: '36px 28px',
          position: 'relative',
          animation: 'fadeIn 0.3s ease'
        }}
      >
        <div className="tape-strip" />

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <BTSMemberAvatar memberId={member.id} size={110} variant="polaroid" showBadge={false} />
        </div>

        <div
          style={{
            display: 'inline-block',
            background: '#E8DED0',
            border: '2px solid #2B2723',
            borderRadius: '12px',
            padding: '2px 12px',
            fontSize: '0.8rem',
            fontWeight: '900',
            color: '#2B2723',
            marginBottom: '12px'
          }}
        >
          {member.name} ✦ PUSHING YOU FORWARD
        </div>

        <h3
          className="font-serif"
          style={{
            fontSize: '1.3rem',
            fontWeight: '800',
            color: '#2B2723',
            marginBottom: '16px',
            minHeight: '44px'
          }}
        >
          “{member.quote}”
        </h3>

        {/* Loading Progress Bar in dried paper tone */}
        <div
          style={{
            height: '10px',
            background: '#F2ECE1',
            border: '2px solid #2B2723',
            borderRadius: '8px',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <div
            style={{
              height: '100%',
              width: '100%',
              background: 'linear-gradient(90deg, #D8C7B5 0%, #BFA991 100%)',
              animation: 'loadingProgress 1.6s ease-in-out'
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes loadingProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
