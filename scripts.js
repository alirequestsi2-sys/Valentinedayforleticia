const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
let yesSize = 1;
let noClickCount = 0;

const noMessages = [
    'NO',
    'Are you sure? :(',
    'Baby please :(',
    'Think about it...',
    'I love you! 💔',
    'Give me a chance! 🥺',
    'Pretty please? 💕'
];

noBtn.addEventListener('click', function() {
    noClickCount++;
    
    const messageIndex = noClickCount % noMessages.length;
    noBtn.textContent = noMessages[messageIndex];
    
    yesSize += 0.3;
    yesBtn.style.transform = `scale(${yesSize})`;
});

yesBtn.addEventListener('click', function() {
    yesBtn.classList.add('celebrate');
    setTimeout(() => {
        yesBtn.classList.remove('celebrate');
    }, 600);
    
    createConfetti();
    
    const specialBox = document.getElementById('specialBox');
    specialBox.classList.add('show');
    
    setTimeout(() => {
        specialBox.scrollIntoView({ behavior: 'smooth' });
    }, 300);
    
    document.body.style.animation = 'none';
    document.body.style.background = 'linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #c71585 100%)';
});

function createConfetti() {
    const colors = ['#ff1493', '#ff69b4', '#ffb6d9', '#ffc0cb', '#ff20d0', '#ff69e0'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const startX = Math.random() * window.innerWidth;
        confetti.style.left = startX + 'px';
        confetti.style.top = '-10px';
        
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

const envelope = document.querySelector('.envelope');
envelope.addEventListener('click', function() {
    envelope.classList.add('open');
});

function initAudioPlayer() {
    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('playBtn');
    const audioProgress = document.getElementById('audioProgress');
    const audioProgressFill = document.getElementById('audioProgressFill');
    const audioTime = document.getElementById('audioTime');
    const volume = document.getElementById('volume');

    if (!audio || !playBtn) return;

    audio.volume = parseFloat(volume ? volume.value : 0.8);

    playBtn.addEventListener('click', () => {
        if (audio.paused) audio.play(); else audio.pause();
    });

    audio.addEventListener('play', () => { playBtn.textContent = '❚❚'; });
    audio.addEventListener('pause', () => { playBtn.textContent = '►'; });

    audio.addEventListener('timeupdate', () => {
        const pct = (audio.currentTime / (audio.duration || 1)) * 100;
        if (audioProgressFill) audioProgressFill.style.width = pct + '%';
        if (audioTime) audioTime.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(audio.duration || 0);
    });

    if (audioProgress) {
        audioProgress.addEventListener('click', (e) => {
            const rect = audioProgress.getBoundingClientRect();
            const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            audio.currentTime = pct * (audio.duration || 0);
        });
    }

    if (volume) {
        volume.addEventListener('input', () => { audio.volume = parseFloat(volume.value); });
    }
}

function formatTime(s) {
    if (!s || isNaN(s)) return '00:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}

// init audio player when DOM is ready
window.addEventListener('load', initAudioPlayer);
// Countdown since confessing (2025-03-28)
function updateCountdown() {
    const start = new Date('2025-03-28T00:00:00');
    const now = new Date();
    let diff = now - start;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const elDays = document.getElementById('days');
    const elHours = document.getElementById('hours');
    const elMinutes = document.getElementById('minutes');
    const elSeconds = document.getElementById('seconds');

    if (elDays) elDays.textContent = days;
    if (elHours) elHours.textContent = String(hours).padStart(2, '0');
    if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, '0');
    if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);
// Note Modal - Show on page load
document.addEventListener('DOMContentLoaded', function() {
    const noteModal = document.getElementById('noteModal');
    const noteClose = document.getElementById('noteClose');
    
    if (noteModal) {
        noteModal.classList.remove('hide');
    }
    
    if (noteClose) {
        noteClose.addEventListener('click', function() {
            if (noteModal) {
                noteModal.classList.add('hide');
            }
        });
    }
    
    if (noteModal) {
        noteModal.addEventListener('click', function(event) {
            if (event.target === noteModal) {
                noteModal.classList.add('hide');
            }
        });
    }
});