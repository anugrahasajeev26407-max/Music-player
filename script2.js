// ── SONG DATA (with real free audio from Pixabay) ──
const songs = [
  {
    id: 1, title: "Neon Midnight", artist: "The Synth Collective",
    album: "Voltage Dreams", emoji: "🎧", genre: "synth",
    src: "song1.mp3"
  },
  {
    id: 2, title: "Café au Lait", artist: "Lunar Groove",
    album: "Morning Rituals", emoji: "☕", genre: "jazz",
    src: "song2.mp3"
  },
  {
    id: 3, title: "Chasing Stars", artist: "Nova Pulse",
    album: "Orbit", emoji: "⭐", genre: "pop",
    src: "song3.mp3"
  },
  {
    id: 4, title: "Rain on Glass", artist: "Misty Filters",
    album: "Slow Motion", emoji: "🌧️", genre: "lofi",
    src: "song4.mp3"
  },
  {
    id: 5, title: "Electric Bloom", artist: "The Synth Collective",
    album: "Voltage Dreams", emoji: "🌸", genre: "synth",
    src: "song5.mp3"
  },
];

// ── AUDIO ENGINE ──
const audio = new Audio();
audio.volume = 0.75;

// ── STATE ──
let currentIndex    = 0;
let isPlaying       = false;
let isShuffle       = false;
let isRepeat        = false;
let liked           = new Set();
let activeGenre     = "all";

// ── DOM ELEMENTS ──
const playBtn        = document.getElementById('playBtn');
const prevBtn        = document.getElementById('prevBtn');
const nextBtn        = document.getElementById('nextBtn');
const shuffleBtn     = document.getElementById('shuffleBtn');
const repeatBtn      = document.getElementById('repeatBtn');
const progressFill   = document.getElementById('progressFill');
const progressTrack  = document.getElementById('progressTrack');
const currentTimeEl  = document.getElementById('currentTime');
const totalTimeEl    = document.getElementById('totalTime');
const trackTitle     = document.getElementById('trackTitle');
const trackArtist    = document.getElementById('trackArtist');
const albumArt       = document.getElementById('albumArt');
const eqBadge        = document.getElementById('eqBadge');
const searchInput    = document.getElementById('searchInput');
const playlistEl     = document.getElementById('playlist');
const volumeSlider   = document.getElementById('volumeSlider');

// ── HELPERS ──
function secsToTime(s) {
  if (isNaN(s)) return '0:00';
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

// ── LOAD TRACK ──
function loadTrack(index) {
  const song = songs[index];
  trackTitle.textContent   = song.title;
  trackArtist.textContent  = `${song.artist} • ${song.album}`;
  albumArt.textContent     = song.emoji;
  audio.src                = song.src;
  progressFill.style.width = '0%';
  currentTimeEl.textContent = '0:00';
  totalTimeEl.textContent   = '0:00';
  renderPlaylist();
}

// ── PLAY / PAUSE ──
function togglePlay() {
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play().catch(() => {});
    isPlaying = true;
  }
  playBtn.textContent = isPlaying ? '⏸' : '▶';
  albumArt.classList.toggle('spin', isPlaying);
  eqBadge.classList.toggle('paused', !isPlaying);
}

// ── NEXT / PREV ──
function nextTrack() {
  isPlaying    = false;
  currentIndex = isShuffle
    ? Math.floor(Math.random() * songs.length)
    : (currentIndex + 1) % songs.length;
  loadTrack(currentIndex);
  togglePlay();
}

function prevTrack() {
  // If more than 3s in, restart current track; else go previous
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  isPlaying    = false;
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadTrack(currentIndex);
  togglePlay();
}

// ── REAL-TIME PROGRESS (from audio element) ──
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width  = percent + '%';
  currentTimeEl.textContent = secsToTime(audio.currentTime);
  totalTimeEl.textContent   = secsToTime(audio.duration);
});

// Auto-advance when song ends
audio.addEventListener('ended', () => {
  isPlaying = false;
  playBtn.textContent = '▶';
  albumArt.classList.remove('spin');
  eqBadge.classList.add('paused');
  if (isRepeat) {
    audio.currentTime = 0;
    togglePlay();
  } else {
    nextTrack();
  }
});

// ── SEEK (click on progress bar) ──
progressTrack.addEventListener('click', e => {
  if (!audio.duration) return;
  const rect = progressTrack.getBoundingClientRect();
  const percent = ((e.clientX - rect.left) / rect.width);
  audio.currentTime = percent * audio.duration;
});

// ── VOLUME ──
volumeSlider.addEventListener('input', e => {
  audio.volume = e.target.value / 100;
});

// ── CONTROLS ──
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

shuffleBtn.addEventListener('click', () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle('active', isShuffle);
});

repeatBtn.addEventListener('click', () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle('active', isRepeat);
});

// ── GENRE FILTER ──
document.querySelectorAll('.tag').forEach(tag => {
  tag.addEventListener('click', () => {
    document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
    tag.classList.add('active');
    activeGenre = tag.dataset.genre;
    renderPlaylist();
  });
});

// ── SEARCH ──
searchInput.addEventListener('input', renderPlaylist);

// ── RENDER PLAYLIST ──
function renderPlaylist() {
  const query = searchInput.value.toLowerCase();
  const filtered = songs.filter(s => {
    const matchGenre  = activeGenre === 'all' || s.genre === activeGenre;
    const matchSearch = s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query);
    return matchGenre && matchSearch;
  });

  playlistEl.innerHTML = '';

  filtered.forEach((song, i) => {
    const isActive    = songs[currentIndex].id === song.id;
    const isLiked     = liked.has(song.id);
    const globalIndex = songs.findIndex(s => s.id === song.id);

    const item = document.createElement('div');
    item.className = `track-item ${isActive ? 'active' : ''}`;
    item.innerHTML = `
      <div class="track-num">${isActive ? '♪' : i + 1}</div>
      <div class="track-thumb">${song.emoji}</div>
      <div class="track-meta">
        <div class="track-name">${song.title}</div>
        <div class="track-sub">${song.artist}</div>
      </div>
      <button class="like-btn ${isLiked ? 'liked' : ''}" data-id="${song.id}">
        ${isLiked ? '❤️' : '🤍'}
      </button>
    `;

    item.addEventListener('click', e => {
      if (e.target.classList.contains('like-btn')) return;
      isPlaying    = false;
      currentIndex = globalIndex;
      loadTrack(currentIndex);
      togglePlay();
    });

    item.querySelector('.like-btn').addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(e.currentTarget.dataset.id);
      if (liked.has(id)) liked.delete(id);
      else liked.add(id);
      renderPlaylist();
    });

    playlistEl.appendChild(item);
  });
}

// ── INIT ──
loadTrack(0);
