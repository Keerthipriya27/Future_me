import React, { useState, useEffect } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import ScrollDriven3DEngine from './components/ScrollDriven3DEngine';
import Scroll3DSectionWrapper from './components/Scroll3DSectionWrapper';
import BTSLockscreenGuard from './components/BTSLockscreenGuard';
import OpeningCoverPage from './components/OpeningCoverPage';
import Ticker from './components/Ticker';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CurrentSelfSection from './components/CurrentSelfSection';
import GoalsSection from './components/GoalsSection';
import TodayStepSection from './components/TodayStepSection';
import CountdownSection from './components/CountdownSection';
import StreakSection from './components/StreakSection';
import BTSSection from './components/BTSSection';
import FutureLetterSection from './components/FutureLetterSection';
import ProgressSection from './components/ProgressSection';
import DailyMotivationCard from './components/DailyMotivationCard';
import FocusModeModal from './components/FocusModeModal';
import LoadingOverlay from './components/LoadingOverlay';
import Footer from './components/Footer';

import { loadAppState, saveAppState, resetToFreshStart } from './utils/storage';

export default function App() {
  const [appState, setAppState] = useState(loadAppState);
  const [isAppLocked, setIsAppLocked] = useState(true); // Lockscreen startup state
  const [activeTab, setActiveTab] = useState('welcome-cover');
  const [focusModalOpen, setFocusModalOpen] = useState(false);
  const [loadingOverlayVisible, setLoadingOverlayVisible] = useState(false);
  const [pendingCallback, setPendingCallback] = useState(null);

  // Sync state to localStorage whenever appState changes
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Reset to 100% Day 0 fresh state helper
  const handleResetFresh = () => {
    const fresh = resetToFreshStart();
    setAppState(fresh);
  };

  // Member motivation loading trigger helper
  const triggerMemberLoading = (callback) => {
    if (callback) setPendingCallback(() => callback);
    setLoadingOverlayVisible(true);
  };

  const handleLoadingClose = () => {
    setLoadingOverlayVisible(false);
    if (pendingCallback) {
      pendingCallback();
      setPendingCallback(null);
    }
  };

  // Goal actions
  const handleAddGoal = (newGoal) => {
    triggerMemberLoading(() => {
      setAppState((prev) => ({
        ...prev,
        goals: [{ ...newGoal, id: `g_${Date.now()}` }, ...prev.goals]
      }));
    });
  };

  const handleToggleGoal = (goalId) => {
    triggerMemberLoading(() => {
      setAppState((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => {
          if (g.id === goalId) {
            const nextCompleted = !g.completed;
            return {
              ...g,
              completed: nextCompleted,
              progress: nextCompleted ? 100 : g.progress
            };
          }
          return g;
        })
      }));
    });
  };

  const handleDeleteGoal = (goalId) => {
    setAppState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId)
    }));
  };

  // Today step actions
  const handleUpdateTodayStep = (updated) => {
    setAppState((prev) => ({
      ...prev,
      todayStep: { ...prev.todayStep, ...updated }
    }));
  };

  // Dynamic Forward Order Streak Check-In with Achievement Note & Proof Screenshot
  const handleCheckInWithProof = (proofData) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setAppState((prev) => {
      const nextCount = prev.streak.count + 1;
      
      // Find first uncompleted day in forward order (Day 1 -> Day 30)
      let marked = false;
      const updatedHistory = prev.streak.history.map((dayItem) => {
        if (!dayItem.completed && !marked) {
          marked = true;
          return {
            ...dayItem,
            completed: true,
            date: todayStr,
            note: proofData.note,
            proofUrl: proofData.proofUrl
          };
        }
        return dayItem;
      });

      return {
        ...prev,
        streak: {
          count: nextCount,
          lastCheckedIn: todayStr,
          history: updatedHistory
        }
      };
    });
  };

  // Countdown action
  const handleSaveCountdown = (countdownData) => {
    setAppState((prev) => ({
      ...prev,
      countdown: countdownData
    }));
  };

  // Letter action
  const handleSaveLetter = (newLetter) => {
    setAppState((prev) => ({
      ...prev,
      letters: [{ ...newLetter, id: `l_${Date.now()}` }, ...prev.letters]
    }));
  };

  // Member selection
  const handleSelectMember = (memberId) => {
    setAppState((prev) => ({
      ...prev,
      activeMemberId: memberId
    }));
    triggerMemberLoading();
  };

  const scrollToSection = (id) => {
    setActiveTab(id);
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#FFF9ED' }}>
      {/* BTS Wallpaper Laptop OS Lockscreen Authentication Startup Guard */}
      {isAppLocked && (
        <BTSLockscreenGuard onUnlocked={() => setIsAppLocked(false)} />
      )}

      {/* 3D Scroll Stage Background Engine */}
      <ScrollDriven3DEngine />

      {/* Subtle Ambient Gold Sparkle Particles */}
      <ParticleCanvas />

      {/* Announcement Ticker */}
      <Ticker />

      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenFocusMode={() => setFocusModalOpen(true)}
        onOpenLanding={() => scrollToSection('welcome-cover')}
        onLockApp={() => setIsAppLocked(true)}
      />

      {/* Chapter 00: Full-Screen Opening Landing Cover Page */}
      <OpeningCoverPage onStepInside={() => scrollToSection('hero')} />

      {/* Main Chapter Content with 3D Scroll Section Transformation */}
      <main style={{ position: 'relative', zIndex: 1, paddingTop: '20px' }}>
        {/* Chapter 01: Hero Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="hero">
          <HeroSection
            onStartJourney={() => scrollToSection('goals')}
            onOpenLetter={() => scrollToSection('letter')}
          />
        </Scroll3DSectionWrapper>

        {/* Chapter 02: Mindset Section in 3D Scroll */}
        <Scroll3DSectionWrapper>
          <CurrentSelfSection />
        </Scroll3DSectionWrapper>

        {/* Chapter 03: Goals Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="goals">
          <GoalsSection
            goals={appState.goals}
            onAddGoal={handleAddGoal}
            onToggleGoal={handleToggleGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        </Scroll3DSectionWrapper>

        {/* Chapter 04: Today's Step Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="today">
          <TodayStepSection
            todayStep={appState.todayStep}
            onUpdateTask={handleUpdateTodayStep}
            onActionTrigger={triggerMemberLoading}
          />
        </Scroll3DSectionWrapper>

        {/* Chapter 05: Countdown Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="countdown">
          <CountdownSection
            countdownData={appState.countdown}
            onSaveCountdown={handleSaveCountdown}
          />
        </Scroll3DSectionWrapper>

        {/* Chapter 06: Streak Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="streak">
          <StreakSection
            streakData={appState.streak}
            onCheckInWithProof={handleCheckInWithProof}
            onResetFresh={handleResetFresh}
          />
        </Scroll3DSectionWrapper>

        {/* Chapter 07: BTS Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="bts">
          <BTSSection
            activeMemberId={appState.activeMemberId}
            onSelectMember={handleSelectMember}
          />
        </Scroll3DSectionWrapper>

        {/* Daily Motivation Card in 3D Scroll */}
        <Scroll3DSectionWrapper>
          <DailyMotivationCard />
        </Scroll3DSectionWrapper>

        {/* Chapter 08: Future Letter Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="letter">
          <FutureLetterSection
            letters={appState.letters}
            onSaveLetter={handleSaveLetter}
            onActionTrigger={triggerMemberLoading}
          />
        </Scroll3DSectionWrapper>

        {/* Chapter 09: Progress Section in 3D Scroll */}
        <Scroll3DSectionWrapper id="progress">
          <ProgressSection
            goals={appState.goals}
            streak={appState.streak}
            stats={appState.stats}
            countdown={appState.countdown}
          />
        </Scroll3DSectionWrapper>
      </main>

      {/* Chapter 10: Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <FocusModeModal
        isVisible={focusModalOpen}
        onClose={() => setFocusModalOpen(false)}
        todayTask={appState.todayStep.task}
        memberId={appState.activeMemberId}
      />

      <LoadingOverlay
        isVisible={loadingOverlayVisible}
        onClose={handleLoadingClose}
      />
    </div>
  );
}
