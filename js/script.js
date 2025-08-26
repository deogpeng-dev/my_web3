const letters = "소프트웨어개발과".split('');
const emojis = ["💻", "🧠", "🖥️", "⌨️", "👨‍💻", "⚙️", "🔍", "🚀"];
const barsContainer = document.getElementById("bars");


const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]; // C4 ~ C5

function playNote(frequency) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  gainNode.gain.setValueAtTime(0.1, ctx.currentTime); 
  oscillator.connect(gainNode).connect(ctx.destination);

  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.5); 
}

function createBars() {
  barsContainer.innerHTML = "";
  letters.forEach((char, i) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.animationDelay = `${i * 0.2}s`;

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = emojis[i % emojis.length];

    bar.innerHTML = `<div>${char}</div>`;
    bar.appendChild(emoji);
    barsContainer.appendChild(bar);
  });
}

createBars();

document.addEventListener('DOMContentLoaded', () => {
  createBars();

  barsContainer.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('bar') || e.target.parentElement.classList.contains('bar')) {
      const bar = e.target.classList.contains('bar') ? e.target : e.target.parentElement;
      bar.style.background = 'linear-gradient(180deg, #00ffc8, #008080)';
      bar.style.transform = 'scale(1.2)';
      const emoji = bar.querySelector('.emoji');
      emoji.textContent = '🎵';

      const index = Array.from(barsContainer.children).indexOf(bar);
      playNote(notes[index % notes.length]); 
    }
  });

  barsContainer.addEventListener('mouseout', (e) => {
    if (e.target.classList.contains('bar') || e.target.parentElement.classList.contains('bar')) {
      const bar = e.target.classList.contains('bar') ? e.target : e.target.parentElement;
      bar.style.background = 'linear-gradient(180deg, #1f2937, #374151)';
      bar.style.transform = 'scale(1)';
      const index = Array.from(barsContainer.children).indexOf(bar);
      const emoji = bar.querySelector('.emoji');
      emoji.textContent = emojis[index % emojis.length];
    }
  });
});
