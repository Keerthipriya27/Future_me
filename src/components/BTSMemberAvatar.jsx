import React from 'react';
import { getMemberById } from '../data/btsMembers';

export default function BTSMemberAvatar({
  memberId = 'v',
  size = 100,
  variant = 'polaroid',
  showBadge = true
}) {
  const member = getMemberById(memberId);

  if (variant === 'polaroid') {
    return (
      <div
        className="photo-polaroid-frame"
        style={{
          display: 'inline-block',
          transform: 'rotate(-2deg)',
          background: '#FFFFFF',
          borderColor: '#2B2723'
        }}
      >
        {/* Washi tape in warm dried paper beige */}
        <div
          style={{
            position: 'absolute',
            top: '-10px',
            left: '50%',
            transform: 'translateX(-50%) rotate(2deg)',
            width: '42px',
            height: '14px',
            background: 'rgba(232, 222, 208, 0.95)',
            border: '1px dashed #2B2723',
            zIndex: 3
          }}
        />

        {/* Photo Container using uploaded image */}
        <div
          style={{
            width: `${size}px`,
            height: `${size * 1.15}px`,
            borderRadius: '4px',
            border: '2px solid #2B2723',
            overflow: 'hidden',
            background: '#E8DED0'
          }}
        >
          <img
            src={member.photoUrl}
            alt={member.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Name tag */}
        <div
          className="font-serif"
          style={{
            marginTop: '6px',
            fontWeight: '800',
            fontSize: '0.85rem',
            color: '#2B2723',
            textAlign: 'center',
            letterSpacing: '0.03em'
          }}
        >
          {member.name} ✦
        </div>
      </div>
    );
  }

  // Circle or Sticker Variant
  return (
    <div
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        display: 'inline-block'
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '2px solid #2B2723',
          boxShadow: '3px 3px 0px #2B2723',
          overflow: 'hidden',
          background: '#E8DED0'
        }}
      >
        <img
          src={member.photoUrl}
          alt={member.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {showBadge && (
        <div
          style={{
            position: 'absolute',
            bottom: '-4px',
            right: '-4px',
            background: '#E8DED0',
            color: '#2B2723',
            border: '2px solid #2B2723',
            borderRadius: '12px',
            padding: '1px 6px',
            fontSize: '0.65rem',
            fontWeight: '900',
            fontFamily: 'Playfair Display, Georgia, serif'
          }}
        >
          {member.name}
        </div>
      )}
    </div>
  );
}
