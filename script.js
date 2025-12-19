const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volumeBarSide');
const currentTimeSpan = document.getElementById('current-time');
const durationSpan = document.getElementById('duration');
const songTitle = document.getElementById('song-title');
const artist = document.getElementById('artist');
const albumArt = document.getElementById('album-art');
const songList = document.getElementById('playlist');

let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

const playlist = [
    {
        title: 'bhajan',
        artist: 'PRIYANSHU',
        src: 'bhajan.mp3',
        albumArt: ''
    },
    {
        title: 'anupam madhur jori',
        artist: 'PRIYANSHU',
        src: 'anupam madhur jori.mp3',
        albumArt: ''
    },
    {
        title: 'bhaj girdhari govind',
        artist: 'PRIYANSHU',
        src: 'Bhaj Girdhari Govind.mp3',
        albumArt: ''
    },
    {
        title: 'MATAK MATAK CHALU',
        artist: 'PRIYANSHU',
        src: 'Matak Matak Chalu-64kbps.mp3',
        albumArt: ''
    },
    {
        title: 'SHARARAT',
        artist: 'PRIYANSHU',
        src: 'Shararat-64kbps.mp3',
        albumArt: ''
    },
    {
        title: 'LOFAR',
        artist: 'PRIYANSHU',
        src: 'Lofar 2-64kbps.mp3',
        albumArt: ''
    },
    {
        title: 'TELCHATTA',
        artist: 'PRIYANSHU',
        src: 'Telchatta-64kbps.mp3',
        albumArt: ''
    },
];

function loadPlaylist() {
    songList.innerHTML = '';
    playlist.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist}`;
        li.addEventListener('click', () => loadSong(index));
        songList.appendChild(li);
    });
}

function loadSong(index) {
    currentSongIndex = index;
    const song = playlist[index];
    audio.src = song.src;
    songTitle.textContent = song.title;
    artist.textContent = song.artist;
    albumArt.src = song.albumArt;
    updateActiveSong(index);
    if (isPlaying) {
        audio.play();
    }
}

function playSong(index) {
    loadSong(index);
    audio.play();
    isPlaying = true;
    playPauseBtn.textContent = '⏸️';
}

function togglePlayPause() {
    if (isPlaying) {
        audio.pause();
        playPauseBtn.textContent = '▶️';
    } else {
        audio.play();
        playPauseBtn.textContent = '⏸️';
    }
    isPlaying = !isPlaying;
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    playSong(currentSongIndex);
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    playSong(currentSongIndex);
}

function updateProgress() {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
    currentTimeSpan.textContent = formatTime(audio.currentTime);
    durationSpan.textContent = formatTime(audio.duration);
}

function setProgress() {
    const time = (progressBar.value / 100) * audio.duration;
    audio.currentTime = time;
}

function updateVolume() {
    audio.volume = volumeBar.value / 100;
}

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function updateActiveSong(index) {
    const items = songList.querySelectorAll('li');
    items.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
}

function nextSong() {
    if (isRepeat) {
        playSong(currentSongIndex);
    } else if (isShuffle) {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * playlist.length);
        } while (randomIndex === currentSongIndex);
        currentSongIndex = randomIndex;
        playSong(currentSongIndex);
    } else {
        currentSongIndex = (currentSongIndex + 1) % playlist.length;
        playSong(currentSongIndex);
    }
}

// Event listeners
playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
shuffleBtn.addEventListener('click', toggleShuffle);
repeatBtn.addEventListener('click', toggleRepeat);
progressBar.addEventListener('input', setProgress);
volumeBar.addEventListener('input', updateVolume);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong); // Autoplay next song

// Initialize
loadPlaylist();
loadSong(currentSongIndex);
