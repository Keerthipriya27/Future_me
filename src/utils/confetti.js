import confetti from 'canvas-confetti';

export const triggerLavenderConfetti = () => {
  // Fire aged paper, cream, gold and old leather confetti burst
  confetti({
    particleCount: 85,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#B8955A', '#C8B294', '#F3E8D0', '#FFF9ED', '#654532', '#3A2117'],
    shapes: ['square', 'circle'],
    ticks: 220,
    gravity: 0.8,
    scalar: 1.1
  });
};

export const triggerHeartConfetti = () => {
  confetti({
    particleCount: 55,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
    colors: ['#B8955A', '#C8B294', '#F3E8D0']
  });
  confetti({
    particleCount: 55,
    angle: 120,
    spread: 55,
    origin: { x: 1 },
    colors: ['#B8955A', '#C8B294', '#F3E8D0']
  });
};
