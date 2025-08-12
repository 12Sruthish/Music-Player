const playlist = [
  {
    title: "SoundHelix Song 1",
    artist: "SoundHelix",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:13"
  },
  {
    title: "SoundHelix Song 2",
    artist: "SoundHelix",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "5:47"
  },
  {
    title: "SoundHelix Song 3",
    artist: "SoundHelix",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "4:50"
  }
];


const audio = document.getElementById('audio');
const playlistElement = document.getElementById('playlist');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');

let currentSongIndex = 0;
let isPlaying = false;

function loadPlaylist() {
  playlistElement.innerHTML = '';
  playlist.forEach((song, index) => {
    const li = document.createElement('li');
    li.textContent = `${song.title} - ${song.artist} (${song.duration})`;
    li.addEventListener('click', () => {
      currentSongIndex = index;
      loadSong();
      playSong();
    });
    playlistElement.appendChild(li);
  });
}

function updatePlaylistUI() {
  const items = playlistElement.querySelectorAll('li');
  items.forEach((item, index) => {
    item.classList.toggle('active', index === currentSongIndex);
  });
}

function loadSong() {
  audio.src = playlist[currentSongIndex].src;
  updatePlaylistUI();
}

function playSong() {
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = '⏸️';
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = '▶️';
}

playPauseBtn.addEventListener('click', () => {
  isPlaying ? pauseSong() : playSong();
});

prevBtn.addEventListener('click', () => {
  currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
  loadSong();
  playSong();
});

nextBtn.addEventListener('click', () => {
  currentSongIndex = (currentSongIndex + 1) % playlist.length;
  loadSong();
  playSong();
});

audio.addEventListener('timeupdate', () => {
  progressBar.max = audio.duration;
  progressBar.value = audio.currentTime;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

progressBar.addEventListener('input', () => {
  audio.currentTime = progressBar.value;
});

volumeSlider.addEventListener('input', () => {
  audio.volume = volumeSlider.value;
});

audio.addEventListener('ended', () => {
  nextBtn.click();
});

function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

// Initialize
loadPlaylist();
loadSong();
audio.volume = 0.5;
