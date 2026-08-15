import React, { useEffect, useState } from 'react';
import { BTS_MEMBERS, BTS_GROUPS, PRABHAS_PHOTOS } from '../data/btsMembers';

export default function ScrollDriven3DEngine() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / (totalHeight || 1)));
      setScrollProgress(progress);

      // Determine active chapter (0 to 9)
      const chapter = Math.min(9, Math.floor(progress * 10));
      setActiveChapter(chapter);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute 3D Camera Stage Transforms from Scroll Progress
  const cameraZ = scrollProgress * -350;
  const cameraY = scrollProgress * -150;
  const cameraRotateX = Math.sin(scrollProgress * Math.PI * 2) * 8;

  // BTS & Prabhas Photo Chapter Mapping along the Scroll Journey
  const chapterPhotos = [
    { name: 'BTS Eternal Youth ✦', img: BTS_GROUPS[0].url, chapter: 0, pos: 'right' },
    { name: 'Prabhas ✦ Rebel Star Courage', img: PRABHAS_PHOTOS[0].url, chapter: 1, pos: 'left' },
    { name: 'RM ✦ Visionary', img: BTS_MEMBERS[1].photoUrl, chapter: 2, pos: 'right' },
    { name: 'Jin ✦ Self-Love', img: BTS_MEMBERS[2].photoUrl, chapter: 3, pos: 'left' },
    { name: 'Prabhas ✦ Unshakeable Focus', img: PRABHAS_PHOTOS[1].url, chapter: 4, pos: 'right' },
    { name: 'j-hope ✦ Sunshine', img: BTS_MEMBERS[4].photoUrl, chapter: 5, pos: 'left' },
    { name: 'Prabhas ✦ Dedication & Greatness', img: PRABHAS_PHOTOS[2].url, chapter: 6, pos: 'right' },
    { name: 'V ✦ Free Spirit', img: BTS_MEMBERS[6].photoUrl, chapter: 7, pos: 'left' },
    { name: 'Jungkook ✦ Passion', img: BTS_MEMBERS[7].photoUrl, chapter: 8, pos: 'right' },
    { name: 'BTS 7 Hearts ✦', img: BTS_GROUPS[4].url, chapter: 9, pos: 'center' }
  ];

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
      {/* 3D Scroll Stage Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          transform: `translate3d(0, ${cameraY}px, ${cameraZ}px) rotateX(${cameraRotateX}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s cubic-bezier(0.1, 0.2, 0.1, 1)'
        }}
      >
        {/* Dynamic BTS & Prabhas Photographs emerging & sliding smoothly in 3D Z-Depth driven by scroll */}
        {chapterPhotos.map((item, idx) => {
          const isActive = activeChapter === item.chapter;
          const isUpcoming = activeChapter + 1 === item.chapter;
          const isPast = activeChapter - 1 === item.chapter;

          if (!isActive && !isUpcoming && !isPast) return null;

          const zPos = (item.chapter - activeChapter) * -280;
          const opacity = isActive ? 0.38 : 0.1;
          const scale = isActive ? 1.05 : 0.85;

          const isRight = item.pos === 'right';
          const isCenter = item.pos === 'center';

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                pointerEvents: 'none',
                top: `${16 + item.chapter * 10}%`,
                left: isCenter ? '32%' : isRight ? 'auto' : '3%',
                right: isRight ? '3%' : 'auto',
                width: isCenter ? '460px' : '240px',
                height: isCenter ? '280px' : '300px',
                background: '#FFFFFF',
                border: '2px solid #B8955A',
                boxShadow: '0 30px 60px rgba(36,21,15,0.25)',
                borderRadius: '20px',
                padding: '10px',
                opacity: opacity,
                transform: `translate3d(0, 0, ${zPos}px) scale(${scale}) rotateY(${isRight ? -12 : 12}deg)`,
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                transformStyle: 'preserve-3d'
              }}
            >
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: '100%',
                  height: 'calc(100% - 28px)',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  borderRadius: '12px',
                  pointerEvents: 'none'
                }}
              />
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  textAlign: 'center',
                  color: '#24150F',
                  marginTop: '6px',
                  fontFamily: 'Playfair Display, Georgia, serif',
                  pointerEvents: 'none'
                }}
              >
                CHAPTER 0{item.chapter + 1} ✦ {item.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
