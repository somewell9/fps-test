export const weapons = [
  {
    name: 'GLOCK 18', clipSize: 20, reserveMax: 120, fireRate: 0.15, auto: false, damage: 25, spread: 0.02, kick: 0.1, reloadTime: 1.2,
    draw: (ctx, kick, muzzle) => {
      ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(8, -100); ctx.lineTo(-8, -100); ctx.fill();
      ctx.fillStyle = '#111'; ctx.fillRect(-3, -100, 6, -5);
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(15, 100); ctx.lineTo(-15, 100); ctx.fill();
      ctx.fillStyle = '#333'; ctx.fillRect(-12, 0, 24, -10);
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-2, -100, 4, -4);
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-6, 0, 4, -8); ctx.fillRect(2, 0, 4, -8);
      if(muzzle > 0) { ctx.fillStyle = '#ffaa00'; ctx.beginPath(); ctx.arc(0, -115, 15 + muzzle*10, 0, Math.PI*2); ctx.fill(); }
    }
  },
  {
    name: 'M4A1', clipSize: 30, reserveMax: 90, fireRate: 0.09, auto: true, damage: 35, spread: 0.03, kick: 0.15, reloadTime: 2.0,
    draw: (ctx, kick, muzzle) => {
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.lineTo(10, -160); ctx.lineTo(-10, -160); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-6, -160); ctx.lineTo(6, -160); ctx.lineTo(4, -240); ctx.lineTo(-4, -240); ctx.fill();
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-4, -240, 8, -15);
      ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(8, -30); ctx.lineTo(-8, -30); ctx.fill();
      ctx.fillStyle = '#111'; ctx.fillRect(-6, -30, 12, -10);
      ctx.clearRect(-2, -28, 4, 15);
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-4, -220); ctx.lineTo(4, -220); ctx.lineTo(2, -245); ctx.lineTo(-2, -245); ctx.fill();
      if(muzzle > 0) { ctx.fillStyle = '#ffcc00'; ctx.beginPath(); ctx.arc(0, -265, 20 + muzzle*20, 0, Math.PI*2); ctx.fill(); }
    }
  },
  {
    name: 'AWP', clipSize: 10, reserveMax: 30, fireRate: 1.5, auto: false, damage: 150, spread: 0.1, kick: 0.8, reloadTime: 3.0,
    draw: (ctx, kick, muzzle) => {
      ctx.fillStyle = '#3a4a3a'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.lineTo(10, -160); ctx.lineTo(-10, -160); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-6, -160); ctx.lineTo(6, -160); ctx.lineTo(4, -300); ctx.lineTo(-4, -300); ctx.fill();
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(-4, -300, 8, -15);
      ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.moveTo(-12, -20); ctx.lineTo(12, -20); ctx.lineTo(10, -80); ctx.lineTo(-10, -80); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-14, -10); ctx.lineTo(14, -10); ctx.lineTo(12, -30); ctx.lineTo(-12, -30); ctx.fill();
      ctx.fillStyle = '#151515'; ctx.beginPath(); ctx.moveTo(-11, -70); ctx.lineTo(11, -70); ctx.lineTo(12, -90); ctx.lineTo(-12, -90); ctx.fill();
      ctx.fillStyle = '#224455'; ctx.beginPath(); ctx.moveTo(-9, -72); ctx.lineTo(9, -72); ctx.lineTo(10, -88); ctx.lineTo(-10, -88); ctx.fill();
      if(muzzle > 0) { ctx.fillStyle = '#ffaa00'; ctx.beginPath(); ctx.arc(0, -325, 30 + muzzle*25, 0, Math.PI*2); ctx.fill(); }
    }
  }
];
