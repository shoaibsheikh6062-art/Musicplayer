const audio = document.getElementById("audio");

const cover = document.getElementById("cover");
const title = document.getElementById("song-title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");
const muteBtn = document.getElementById("mute");
const autoplay = document.getElementById("autoplay");

const playlistContainer = document.getElementById("playlist");

// Add your songs here
const songs = [
    {
        title: "Dreams",
        artist: "Music Artist 1",
        src: "songs/song1.mp3",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600"
    },
    {
        title: "Night Vibes",
        artist: "Music Artist 2",
        src: "songs/song2.mp3",
        cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600"
    },
    {
        title: "Peaceful Moments",
        artist: "Music Artist 3",
        src: "songs/song3.mp3",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600"
    },
    {
        title: "Feel the Music",
        artist: "Music Artist 4",
        src: "songs/song4.mp3",
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600"
    }
];

let songIndex = 0;

// Format seconds into minutes and seconds
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

// Load selected song
function loadSong(index) {
    const song = songs[index];

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;

    audio.src = song.src;

    progress.value = 0;
    currentTimeEl.textContent = "0:00";
    durationEl.textContent = "0:00";

    updatePlaylist();
}

// Play song
async function playSong() {
    try {
        await audio.play();
        playBtn.textContent = "❚❚";
        playBtn.title = "Pause";
    } catch (error) {
        playBtn.textContent = "▶";
        alert("Unable to play this song. Please check your MP3 file.");
    }
}

// Pause song
function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
    playBtn.title = "Play";
}

// Play/Pause button
playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// Next song
function nextSong(shouldPlay = true) {
    songIndex = (songIndex + 1) % songs.length;

    loadSong(songIndex);

    if (shouldPlay) {
        playSong();
    }
}

nextBtn.addEventListener("click", () => {
    nextSong();
});

// Previous song
function previousSong() {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    songIndex = (songIndex - 1 + songs.length) % songs.length;

    loadSong(songIndex);
    playSong();
}

prevBtn.addEventListener("click", previousSong);

// Update progress bar
audio.addEventListener("timeupdate", () => {
    if (audio.duration && Number.isFinite(audio.duration)) {
        const percent = (audio.currentTime / audio.duration) * 100;

        progress.value = percent;

        currentTimeEl.textContent = formatTime(audio.currentTime);
    }
});

// Display song duration
audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
});

// Seek song by clicking progress bar
progress.addEventListener("input", () => {
    if (audio.duration && Number.isFinite(audio.duration)) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Volume control
audio.volume = 0.7;

volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);

    muteBtn.textContent = audio.volume === 0 ? "Unmute" : "Mute";
});

// Mute / Unmute
let previousVolume = 0.7;

muteBtn.addEventListener("click", () => {
    if (audio.volume > 0) {
        previousVolume = audio.volume;
        audio.volume = 0;
        volume.value = 0;
        muteBtn.textContent = "Unmute";
    } else {
        audio.volume = previousVolume || 0.7;
        volume.value = audio.volume;
        muteBtn.textContent = "Mute";
    }
});

// Autoplay next song when current song ends
audio.addEventListener("ended", () => {
    if (autoplay.checked) {
        nextSong();
    } else {
        playBtn.textContent = "▶";
    }
});

// Create playlist
function createPlaylist() {
    playlistContainer.innerHTML = "";

    songs.forEach((song, index) => {
        const item = document.createElement("div");

        item.classList.add("playlist-item");

        item.innerHTML = `
            <img src="${song.cover}" alt="Album cover">

            <div class="track-details">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span class="track-number">
                ${String(index + 1).padStart(2, "0")}
            </span>
        `;

        item.addEventListener("click", () => {
            songIndex = index;
            loadSong(songIndex);
            playSong();
        });

        playlistContainer.appendChild(item);
    });

    updatePlaylist();
}

// Highlight currently selected song
function updatePlaylist() {
    const items = document.querySelectorAll(".playlist-item");

    items.forEach((item, index) => {
        item.classList.toggle("active", index === songIndex);
    });
}

// Reset play button when song pauses or ends
audio.addEventListener("pause", () => {
    playBtn.textContent = "▶";
    playBtn.title = "Play";
});

audio.addEventListener("play", () => {
    playBtn.textContent = "❚❚";
    playBtn.title = "Pause";
});

// Start player
createPlaylist();
loadSong(songIndex);