import React, { useState } from 'react';
import { Menu, X, Moon, Sparkles, Lock } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenFocusMode, onOpenLanding, onLockApp }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'goals', label: 'GOALS' },
    { id: 'today', label: 'TODAY\'S STEP' },
    { id: 'bts', label: 'MOTIVATION' },
    { id: 'letter', label: 'LETTER' },
    { id: 'progress', label: 'PROGRESS' }
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        padding: '14px 20px',
        background: 'rgba(36, 21, 15, 0.96)',
        backdropFilter: 'blur(10px)',
        borderBottom: '2px solid #B8955A'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Editorial Brand Logo */}
        <div
          onClick={() => handleNavClick('hero')}
          style={{
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              background: '#B8955A',
              border: '2px solid #FFF9ED',
              borderRadius: '8px',
              boxShadow: '2px 2px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '900',
              fontSize: '1.2rem',
              color: '#24150F'
            }}
          >
            📖
          </div>
          <div>
            <div
              className="font-serif"
              style={{
                fontWeight: '900',
                fontSize: '1.25rem',
                lineHeight: '1',
                color: '#FFF9ED',
                letterSpacing: '0.02em'
              }}
            >
              Hi Darling
            </div>
            <div
              className="font-handwriting"
              style={{
                fontSize: '0.95rem',
                color: '#C8B294',
                fontWeight: '700',
                lineHeight: '1'
              }}
            >
              All is well ✦
            </div>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <div
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: '#3A2117',
            padding: '6px 14px',
            borderRadius: '40px',
            border: '2px solid #B8955A',
            boxShadow: '3px 3px 0px #000000'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: isActive ? '#B8955A' : 'transparent',
                  color: isActive ? '#24150F' : '#F3E8D0',
                  border: isActive ? '2px solid #FFF9ED' : '2px solid transparent',
                  borderRadius: '20px',
                  padding: '6px 16px',
                  fontWeight: '700',
                  fontSize: '0.85rem',
                  fontFamily: 'Playfair Display, Georgia, serif',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Action Buttons: MY WORLD ✦ + FOCUS ROOM + LOCK */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {onOpenLanding && (
            <button
              onClick={onOpenLanding}
              className="btn-brutal btn-brutal-secondary"
              style={{
                padding: '8px 16px',
                fontSize: '0.85rem',
                background: '#F3E8D0',
                color: '#24150F',
                border: '1px solid #B8955A'
              }}
            >
              <Sparkles size={15} />
              <span className="desktop-only">My World</span>
            </button>
          )}

          <button
            onClick={onOpenFocusMode}
            className="btn-brutal"
            style={{
              padding: '8px 18px',
              fontSize: '0.85rem',
              background: '#B8955A',
              color: '#24150F'
            }}
          >
            <Moon size={15} />
            <span className="desktop-only">FOCUS ROOM</span>
          </button>

          {onLockApp && (
            <button
              onClick={onLockApp}
              className="btn-brutal btn-brutal-dark"
              style={{
                padding: '8px 14px',
                fontSize: '0.85rem'
              }}
              title="Lock Digital Diary"
            >
              <Lock size={15} color="#B8955A" />
              <span className="desktop-only">LOCK</span>
            </button>
          )}

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none',
              background: '#3A2117',
              border: '2px solid #B8955A',
              color: '#FFF9ED',
              boxShadow: '2px 2px 0px #000000',
              borderRadius: '8px',
              padding: '6px',
              cursor: 'pointer'
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            marginTop: '12px',
            background: '#24150F',
            border: '2px solid #B8955A',
            borderRadius: '14px',
            boxShadow: '4px 4px 0px #000000',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                textAlign: 'left',
                padding: '10px 14px',
                background: activeTab === item.id ? '#B8955A' : '#3A2117',
                color: activeTab === item.id ? '#24150F' : '#FFF9ED',
                border: '2px solid #B8955A',
                borderRadius: '10px',
                fontWeight: '700',
                fontFamily: 'Playfair Display, Georgia, serif'
              }}
            >
              {item.label}
            </button>
          ))}
          {onLockApp && (
            <button
              onClick={() => {
                setMobileOpen(false);
                onLockApp();
              }}
              style={{
                textAlign: 'left',
                padding: '10px 14px',
                background: '#24150F',
                color: '#FFF9ED',
                border: '2px solid #B8955A',
                borderRadius: '10px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Lock size={16} color="#B8955A" /> LOCK DIARY
            </button>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 840px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .desktop-only { display: none; }
        }
      `}</style>
    </nav>
  );
}
