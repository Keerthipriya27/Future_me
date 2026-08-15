import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Fingerprint, Key, ShieldCheck, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { USER_PROFILE } from '../data/userProfile';
import { getSavedPin, savePin } from '../utils/storage';
import { triggerLavenderConfetti } from '../utils/confetti';
import {
  isBiometricSensorAvailable,
  registerRealFingerprint,
  authenticateRealFingerprint,
  hasRegisteredFingerprint
} from '../utils/webauthn';

export default function BTSLockscreenGuard({ onUnlocked }) {
  const [savedPin, setSavedPinState] = useState(getSavedPin());
  const [pinInput, setPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [hasFingerprint, setHasFingerprint] = useState(hasRegisteredFingerprint());

  const isFirstTimeSetup = !savedPin;

  // Check WebAuthn Hardware Sensor Availability on Mount
  useEffect(() => {
    isBiometricSensorAvailable().then((available) => {
      setBiometricAvailable(available);
    });
  }, []);

  // Live Clock Updater
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });

  // Handle Setting PIN (First Time Setup)
  const handleSetupPin = async (e) => {
    e.preventDefault();
    if (pinInput.length < 4) {
      setErrorMsg('PIN must be at least 4 digits');
      return;
    }
    if (pinInput !== confirmPinInput) {
      setErrorMsg('PINs do not match. Please try again.');
      return;
    }

    savePin(pinInput);
    setSavedPinState(pinInput);

    if (biometricAvailable) {
      try {
        setInfoMsg('Please touch your fingerprint sensor to register biometrics...');
        await registerRealFingerprint('Keerthi');
        setHasFingerprint(true);
      } catch (err) {
        console.log('Biometric registration skipped or error:', err);
      }
    }

    triggerUnlock();
  };

  // Handle Verifying PIN (Returning User)
  const handleVerifyPin = (e) => {
    e.preventDefault();
    if (pinInput === savedPin) {
      triggerUnlock();
    } else {
      setErrorMsg('Incorrect Password/PIN. Access Denied 🔒');
      setPinInput('');
    }
  };

  // REAL Hardware Fingerprint Authentication Trigger
  const handleRealFingerprintScan = async () => {
    setErrorMsg('');
    setInfoMsg('Scanning fingerprint... Touch your device sensor now 👆');

    try {
      if (!hasFingerprint) {
        await registerRealFingerprint('Keerthi');
        setHasFingerprint(true);
        setInfoMsg('Real fingerprint registered successfully! Unlocking...');
      } else {
        await authenticateRealFingerprint();
        setInfoMsg('Fingerprint verified by device sensor! 🔓');
      }
      triggerUnlock();
    } catch (err) {
      console.error('WebAuthn fingerprint error:', err);
      setErrorMsg(err.message || 'Fingerprint scan failed or cancelled by user.');
      setInfoMsg('');
    }
  };

  const triggerUnlock = () => {
    setErrorMsg('');
    setIsUnlocking(true);
    triggerLavenderConfetti();
    setTimeout(() => {
      onUnlocked();
    }, 600);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'linear-gradient(135deg, #1A0E0A 0%, #24150F 50%, #3A2117 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '30px 24px',
        overflowY: 'auto',
        color: '#FFF9ED',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        opacity: isUnlocking ? 0 : 1,
        transform: isUnlocking ? 'scale(1.08)' : 'scale(1)',
        pointerEvents: isUnlocking ? 'none' : 'auto'
      }}
    >
      {/* Top Status Bar */}
      <header
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1200px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.85rem',
          fontWeight: '800',
          letterSpacing: '0.05em',
          background: 'rgba(36, 21, 15, 0.75)',
          backdropFilter: 'blur(10px)',
          padding: '12px 24px',
          borderRadius: '20px',
          border: '1px solid #B8955A'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lock size={16} color="#B8955A" />
          <span>FUTURE ME · SECURE DIARY</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span>💜 Annyeonghaseyo 💜</span>
        </div>
      </header>

      {/* SINGLE AESTHETIC CALLIGRAPHY QUOTE IN THE CORNER */}
      <div
        style={{
          position: 'absolute',
          bottom: '36px',
          right: '36px',
          zIndex: 5,
          maxWidth: '320px',
          textAlign: 'right',
          pointerEvents: 'none'
        }}
        className="desktop-only"
      >
        <div
          className="font-handwriting"
          style={{
            fontSize: '1.8rem',
            color: '#C8B294',
            fontWeight: '700',
            lineHeight: '1.3',
            fontStyle: 'italic',
            textShadow: '0 4px 12px rgba(0,0,0,0.6)'
          }}
        >
          “I am building the version of me I dream about.”
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#B8955A', marginTop: '4px', letterSpacing: '0.08em' }}>
          — KEERTHI ✦
        </div>
      </div>

      {/* Center OS Lockscreen Auth Panel */}
      <main
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '430px',
          margin: 'auto',
          background: 'rgba(36, 21, 15, 0.92)',
          backdropFilter: 'blur(16px)',
          border: '2px solid #B8955A',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.7)',
          borderRadius: '32px',
          padding: '38px 28px',
          textAlign: 'center'
        }}
      >
        {/* Live Clock Display */}
        <div style={{ marginBottom: '20px' }}>
          <div
            className="font-serif"
            style={{
              fontSize: '3.4rem',
              fontWeight: '900',
              lineHeight: '1',
              color: '#FFF9ED',
              letterSpacing: '-0.03em'
            }}
          >
            {timeString}
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#C8B294', marginTop: '6px' }}>
            {dateString}
          </div>
        </div>

        {/* User Portrait Avatar */}
        <div style={{ marginBottom: '16px', position: 'relative', display: 'inline-block' }}>
          <div
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              border: '3px solid #B8955A',
              overflow: 'hidden',
              boxShadow: '0 12px 30px rgba(184, 149, 90, 0.4)',
              margin: '0 auto'
            }}
          >
            <img
              src={USER_PROFILE.photoMain}
              alt="Keerthi"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '-4px',
              right: '-4px',
              background: '#B8955A',
              color: '#24150F',
              borderRadius: '50%',
              padding: '4px'
            }}
          >
            <ShieldCheck size={16} />
          </div>
        </div>

        <h3 className="font-serif" style={{ fontSize: '1.5rem', fontWeight: '900', color: '#FFF9ED', marginBottom: '4px' }}>
          {isFirstTimeSetup ? 'SET YOUR SECRET PIN' : 'WELCOME BACK, KEERTHI'}
        </h3>
        <p style={{ color: '#C8B294', fontSize: '0.85rem', fontWeight: '600', marginBottom: '20px' }}>
          {isFirstTimeSetup
            ? 'Create a 4-digit PIN or use real fingerprint sensor'
            : 'Scan your real fingerprint or enter password'}
        </p>

        {/* Notifications */}
        {infoMsg && (
          <div
            style={{
              background: 'rgba(184, 149, 90, 0.2)',
              border: '1px solid #B8955A',
              color: '#FFF9ED',
              padding: '10px 14px',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: '700',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} color="#B8955A" />
            <span>{infoMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid #EF4444',
              color: '#FCA5A5',
              padding: '10px 14px',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: '700',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Real Fingerprint Scanner Button */}
        <div style={{ marginBottom: '20px' }}>
          <button
            type="button"
            onClick={handleRealFingerprintScan}
            className="btn-brutal"
            style={{
              width: '100%',
              padding: '16px',
              fontSize: '1.05rem',
              background: '#B8955A',
              color: '#24150F',
              boxShadow: '0 8px 24px rgba(184, 149, 90, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <Fingerprint size={24} />
            <span>TOUCH SENSOR TO SCAN REAL FINGERPRINT 👆</span>
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            margin: '16px 0',
            color: '#C8B294',
            fontSize: '0.75rem',
            fontWeight: '800'
          }}
        >
          <div style={{ flexGrow: 1, height: '1px', background: 'rgba(200, 178, 148, 0.3)' }} />
          <span>OR UNLOCK WITH PIN</span>
          <div style={{ flexGrow: 1, height: '1px', background: 'rgba(200, 178, 148, 0.3)' }} />
        </div>

        <form onSubmit={isFirstTimeSetup ? handleSetupPin : handleVerifyPin}>
          <div style={{ marginBottom: '14px' }}>
            <input
              type="password"
              placeholder={isFirstTimeSetup ? 'Enter 4-digit PIN' : 'Enter Password / PIN'}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 18px',
                fontSize: '1.2rem',
                fontWeight: '900',
                letterSpacing: '0.3em',
                textAlign: 'center',
                border: '1px solid #B8955A',
                borderRadius: '14px',
                background: '#24150F',
                color: '#FFF9ED'
              }}
            />
          </div>

          {isFirstTimeSetup && (
            <div style={{ marginBottom: '16px' }}>
              <input
                type="password"
                placeholder="Confirm 4-digit PIN"
                value={confirmPinInput}
                onChange={(e) => setConfirmPinInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 18px',
                  fontSize: '1.2rem',
                  fontWeight: '900',
                  letterSpacing: '0.3em',
                  textAlign: 'center',
                  border: '1px solid #B8955A',
                  borderRadius: '14px',
                  background: '#24150F',
                  color: '#FFF9ED'
                }}
              />
            </div>
          )}

          <button
            type="submit"
            className="btn-brutal btn-brutal-secondary"
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '0.95rem'
            }}
          >
            {isFirstTimeSetup ? 'SAVE PIN & UNLOCK 🔒' : 'UNLOCK WITH PIN 🔓'}
          </button>
        </form>
      </main>

      {/* Footer Branding */}
      <footer
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          fontSize: '0.8rem',
          color: '#FFF9ED',
          fontWeight: '700',
          background: 'rgba(26, 14, 10, 0.75)',
          backdropFilter: 'blur(8px)',
          padding: '8px 20px',
          borderRadius: '16px',
          border: '1px solid rgba(184, 149, 90, 0.4)'
        }}
      >
        ALL THE BEST TO ME 🤎
      </footer>
    </div>
  );
}
