/**
 * JUDAS - Battle of Legends
 * Music Player Application
 */

// DOM Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');
const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
const progressHandle = document.getElementById('progress-handle');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeBar = document.getElementById('volume-bar');
const volumeLevel = document.getElementById('volume-level');
const vinyl = document.getElementById('vinyl');
const lyricsContent = document.getElementById('lyrics-content');
const cursePower = document.getElementById('curse-power');
const infinityPower = document.getElementById('infinity-power');
const curseStat = document.getElementById('curse-stat');
const infinityStat = document.getElementById('infinity-stat');
const intensityStat = document.getElementById('intensity-stat');
const particlesContainer = document.getElementById('particles');
const fighterLeft = document.getElementById('fighter-left');
const fighterRight = document.getElementById('fighter-right');

// State
let isPlaying = false;
let isRepeat = false;
let isShuffle = false;
let currentLyricIndex = 0;

// Lyrics with timestamps (in seconds)
// Synced lyrics for Judas
const lyrics = [
    { time: 3, text: "Oh, whoa-whoa, oh-oh" },
    { time: 6, text: "I'm in love with Judas, Judas" },
    { time: 8, text: "Oh-oh-oh-oh-oh" },
    { time: 11, text: "I'm in love with Judas, Judas" },
    { time: 13, text: "Judas, Juda-ah-ah, Judas, Juda-ah-ah" },
    { time: 16, text: "Judas, Juda-ah-ah, Judas, Gaga" },
    { time: 18, text: "Judas, Juda-ah-ah, Judas, Juda-ah-ah" },
    { time: 21, text: "Judas, Juda-ah-ah, Judas, Gaga" },
    { time: 23, text: "When he calls to me, I am ready" },
    { time: 26, text: "I'll wash his feet with my hair if he needs" },
    { time: 28, text: "Forgive him when his tongue lies through his brain" },
    { time: 33, text: "Even after three times, he betrays me" },
    { time: 36, text: "Ah-ah, ah-ah-ah-ah, ah-ah, ah-ah-ah-ah" },
    { time: 41, text: "I'll bring him down, bring him down, down" },
    { time: 43, text: "Ah-ah, ah-ah-ah-ah, ah-ah, ah-ah-ah-ah" },
    { time: 48, text: "A king with no crown, king with no crown" },
    { time: 50, text: "I'm just a Holy Fool, oh, baby, it's so cruel" },
    { time: 54, text: "But I'm still in love with Judas, baby" },
    { time: 57, text: "I'm just a Holy Fool, oh, baby, it's so cruel" },
    { time: 62, text: "But I'm still in love with Judas, baby" },
    { time: 64, text: "Oh, whoa-whoa, oh-oh" },
    { time: 66, text: "I'm in love with Judas, Judas" },
    { time: 69, text: "Oh-oh-oh-oh-oh" },
    { time: 71, text: "I'm in love with Judas, Judas" },
    { time: 74, text: "Judas, Juda-ah-ah, Judas, Juda-ah-ah" },
    { time: 76, text: "Judas, Juda-ah-ah, Judas, Gaga" },
    { time: 79, text: "I couldn't love a man so purely" },
    { time: 83, text: "Even prophets forgave his goofy way" },
    { time: 85, text: "I've learned love is like a brick, you can" },
    { time: 90, text: "Build a house or sink a dead body" },
    { time: 93, text: "Ah-ah, ah-ah-ah-ah, ah-ah, ah-ah-ah-ah" },
    { time: 98, text: "I'll bring him down, bring him down, down" },
    { time: 100, text: "Ah-ah, ah-ah-ah-ah, ah-ah, ah-ah-ah-ah" },
    { time: 105, text: "A king with no crown, king with no crown" },
    { time: 107, text: "I'm just a Holy Fool, oh, baby, it's so cruel" },
    { time: 111, text: "But I'm still in love with Judas, baby" },
    { time: 114, text: "I'm just a Holy Fool, oh, baby, it's so cruel" },
    { time: 119, text: "But I'm still in love with Judas, baby" },
    { time: 121, text: "Oh, whoa-whoa, oh-oh" },
    { time: 124, text: "I'm in love with Juda-as, Juda-as" },
    { time: 126, text: "Oh-oh-oh-oh-oh" },
    { time: 129, text: "I'm in love with Juda-as, Juda-as" },
    { time: 131, text: "Ew" },
    { time: 133, text: "In the most Biblical sense, I am beyond repentance" },
    { time: 137, text: "Fame hooker, prostitute, wench vomits her mind" },
    { time: 141, text: "But in the cultural sense, I just speak in future tense" },
    { time: 146, text: "Judas, kiss me if offensed, or wear ear condom next time" },
    { time: 150, text: "I wanna love you" },
    { time: 152, text: "But something's pulling me away from you" },
    { time: 155, text: "Jesus is my virtue" },
    { time: 157, text: "And Judas is the demon I cling to" },
    { time: 160, text: "I cling to" },
    { time: 162, text: "Just a Holy Fool, oh, baby, it's so cruel" },
    { time: 166, text: "But I'm still in love with Judas, baby" },
    { time: 169, text: "I'm just a Holy Fool, oh, baby, it's so cruel" },
    { time: 174, text: "But I'm still in love with Judas, baby" },
    { time: 176, text: "Oh, whoa-whoa, oh-oh" },
    { time: 178, text: "I'm in love with Judas, Judas" },
    { time: 181, text: "Oh-oh-oh-oh-oh" },
    { time: 183, text: "I'm in love with Judas, Judas" },
    { time: 186, text: "Judas, Juda-ah-ah, Judas, Juda-ah-ah" },
    { time: 188, text: "Judas, Juda-ah-ah, Judas, Gaga" }
];

// Initialize
function init() {
    createParticles();
    setupEventListeners();
    renderLyrics();
    setVolume(0.7);
}

// Create floating particles
function createParticles() {
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createParticle('curse');
        createParticle('infinity');
    }
}

function createParticle(type) {
    const particle = document.createElement('div');
    particle.className = `particle ${type}`;

    // Random position
    if (type === 'curse') {
        particle.style.left = `${Math.random() * 40}%`;
    } else {
        particle.style.right = `${Math.random() * 40}%`;
        particle.style.left = 'auto';
    }

    // Random animation delay and duration
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.animationDuration = `${6 + Math.random() * 4}s`;

    // Random size
    const size = 2 + Math.random() * 4;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particlesContainer.appendChild(particle);
}

// Setup event listeners
function setupEventListeners() {
    // Play/Pause
    playBtn.addEventListener('click', togglePlay);

    // Progress bar
    progressBar.addEventListener('click', setProgress);

    // Volume
    volumeBar.addEventListener('click', setVolumeFromClick);

    // Audio events
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleSongEnd);

    // Control buttons
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    prevBtn.addEventListener('click', restart);
    nextBtn.addEventListener('click', restart);

    // Keyboard controls
    document.addEventListener('keydown', handleKeyboard);
}

// Toggle play/pause
function togglePlay() {
    if (isPlaying) {
        pause();
    } else {
        play();
    }
}

function play() {
    audio.play().catch(e => {
        console.log('Audio play failed:', e);
        // Show message if no audio file
        if (!audio.src || audio.error) {
            alert('Please add your audio file (judas.mp3) to the assets folder!');
        }
    });
    isPlaying = true;
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    vinyl.classList.add('spinning');
    document.body.classList.add('playing');
    intensityStat.textContent = 'FIGHTING';
}

function pause() {
    audio.pause();
    isPlaying = false;
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    vinyl.classList.remove('spinning');
    document.body.classList.remove('playing');
    intensityStat.textContent = 'PAUSED';
}

// Update progress bar
function updateProgress() {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = `${percent}%`;
    progressHandle.style.left = `${percent}%`;

    // Update time display
    currentTimeEl.textContent = formatTime(audio.currentTime);

    // Update power bars with audio visualization effect
    updatePowerBars(percent);

    // Update lyrics
    updateLyrics();
}

// Update power bars
function updatePowerBars(progress) {
    // Simulate battle intensity based on progress
    const curseValue = 30 + Math.sin(audio.currentTime * 0.5) * 30 + Math.random() * 10;
    const infinityValue = 30 + Math.cos(audio.currentTime * 0.5) * 30 + Math.random() * 10;

    cursePower.style.width = `${Math.min(100, curseValue)}%`;
    infinityPower.style.width = `${Math.min(100, infinityValue)}%`;

    curseStat.textContent = `${Math.round(curseValue)}%`;
    infinityStat.textContent = `${Math.round(infinityValue)}%`;

    // Add shake effect when power is high
    if (curseValue > 70) {
        fighterLeft.style.animation = 'shake 0.1s ease-in-out';
    } else {
        fighterLeft.style.animation = '';
    }

    if (infinityValue > 70) {
        fighterRight.style.animation = 'shake 0.1s ease-in-out';
    } else {
        fighterRight.style.animation = '';
    }
}

// Update duration display
function updateDuration() {
    durationEl.textContent = formatTime(audio.duration);
}

// Set progress from click
function setProgress(e) {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
}

// Set volume from click
function setVolumeFromClick(e) {
    const rect = volumeBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    setVolume(Math.max(0, Math.min(1, percent)));
}

// Set volume
function setVolume(value) {
    audio.volume = value;
    volumeLevel.style.width = `${value * 100}%`;
}

// Format time (seconds to mm:ss)
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Handle song end
function handleSongEnd() {
    if (isRepeat) {
        audio.currentTime = 0;
        play();
    } else {
        pause();
        intensityStat.textContent = 'FINISHED';
    }
}

// Toggle shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
}

// Toggle repeat
function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
}

// Restart song
function restart() {
    audio.currentTime = 0;
    if (isPlaying) {
        play();
    }
}

// Keyboard controls
function handleKeyboard(e) {
    switch (e.code) {
        case 'Space':
            e.preventDefault();
            togglePlay();
            break;
        case 'ArrowRight':
            audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
            break;
        case 'ArrowLeft':
            audio.currentTime = Math.max(0, audio.currentTime - 5);
            break;
        case 'ArrowUp':
            setVolume(Math.min(1, audio.volume + 0.1));
            break;
        case 'ArrowDown':
            setVolume(Math.max(0, audio.volume - 0.1));
            break;
    }
}

// Render lyrics
function renderLyrics() {
    lyricsContent.innerHTML = lyrics.map((lyric, index) =>
        `<p class="lyrics-line" data-index="${index}" data-time="${lyric.time}">${lyric.text}</p>`
    ).join('');
}

// Update lyrics highlighting
function updateLyrics() {
    const currentTime = audio.currentTime;

    // Find current lyric
    for (let i = lyrics.length - 1; i >= 0; i--) {
        if (currentTime >= lyrics[i].time) {
            if (currentLyricIndex !== i) {
                currentLyricIndex = i;
                highlightLyric(i);
            }
            break;
        }
    }
}

// Highlight current lyric
function highlightLyric(index) {
    const lines = document.querySelectorAll('.lyrics-line');
    lines.forEach((line, i) => {
        line.classList.toggle('active', i === index);
    });

    // Scroll to active lyric
    const activeLine = lines[index];
    if (activeLine) {
        activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Add shake animation to CSS dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
