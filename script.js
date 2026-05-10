const audio = document.getElementById("audio");
const play = document.getElementById("play");
const previous = document.getElementById("prev");
const nextPlay = document.getElementById("next");

const songTitle = document.getElementById("title");
const songArtist = document.getElementById("artist");
const cover = document.getElementById("cover");

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const progress = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");

const playlist = document.getElementById("playlist");

const setupScreen = document.getElementById("setup-screen");
const musicPlayer = document.getElementById("music-player");

const nameInput = document.getElementById("name-input");
const saveNameBtn = document.getElementById("save-name");

const helloUser = document.getElementById("hello-user");

const fileInput = document.getElementById("file-input");
const songs = [
  {
    title: "Joy to the world",
    artist: "Dolly Parton",
    src: "audio/song1.mp3",
    cover: "image/song1.jpeg"
  },

  {
    title: "Blessings",
    artist: "Theresa Phondo",
    src: "audio/song2.mp3",
    cover: "image/song2.jpeg"
  },

  {
    title: "Beautiful People",
    artist: "Chike",
    src: "audio/song3.mp3",
    cover: "image/song3.jpeg"
  }
];
let currentSongIndex =
  Number(localStorage.getItem("currentSongIndex")) || 0;
function loadSong(index) {
  const song = songs[index];

  audio.src = song.src;

  cover.src = song.cover;

  songTitle.textContent = song.title;

  songArtist.textContent = song.artist;

  localStorage.setItem("currentSongIndex", index);

  updateActiveSong();
}
function updateActiveSong() {
  const playlistSongs = document.querySelectorAll("#playlist p");

  playlistSongs.forEach((song, index) => {
    if (index === currentSongIndex) {
      song.classList.add("active-song");
    } else {
      song.classList.remove("active-song");
    }
  });
}
loadSong(currentSongIndex);
play.addEventListener("click", () => {

  if (audio.paused) {

    audio.play();

    play.textContent = "Pause";

    cover.classList.add("rotate");

  } else {

    audio.pause();

    play.textContent = "Play";

    cover.classList.remove("rotate");
  }
});
nextPlay.addEventListener("click", () => {

  currentSongIndex++;

  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }

  loadSong(currentSongIndex);

  audio.play();

  play.textContent = "Pause";

  cover.classList.add("rotate");
});
previous.addEventListener("click", () => {

  currentSongIndex--;

  if (currentSongIndex < 0) {
    currentSongIndex = songs.length - 1;
  }

  loadSong(currentSongIndex);

  audio.play();

  play.textContent = "Pause";

  cover.classList.add("rotate");
});
audio.addEventListener("ended", () => {

  currentSongIndex++;

  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }

  loadSong(currentSongIndex);

  audio.play();

  play.textContent = "Pause";

  cover.classList.add("rotate");
});
audio.addEventListener("timeupdate", () => {

  const currentTime = audio.currentTime;

  const duration = audio.duration;

  localStorage.setItem("currentTime", currentTime);

  let minutes = Math.floor(currentTime / 60);

  let seconds = Math.floor(currentTime % 60);

  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  currentTimeEl.textContent = `${minutes}:${seconds}`;

  if (duration) {

    let dMinutes = Math.floor(duration / 60);

    let dSeconds = Math.floor(duration % 60);

    if (dSeconds < 10) {
      dSeconds = "0" + dSeconds;
    }

    durationEl.textContent = `${dMinutes}:${dSeconds}`;

    const progressPercent =
      (currentTime / duration) * 100;

    progressBar.style.width =
      progressPercent + "%";
  }
});
progress.addEventListener("click", (e) => {

  const width = progress.clientWidth;

  const clickX = e.offsetX;

  const duration = audio.duration;

  audio.currentTime =
    (clickX / width) * duration;
});
songs.forEach((song, index) => {

  const songItem =
    document.createElement("p");

  songItem.textContent =
    song.title;

  songItem.addEventListener("click", () => {

    currentSongIndex = index;

    loadSong(currentSongIndex);

    audio.play();

    play.textContent = "Pause";

    cover.classList.add("rotate");
  });

  playlist.appendChild(songItem);
});
const savedName =
  localStorage.getItem("username");
if (savedName) {

  setupScreen.style.display = "none";

  musicPlayer.style.display = "block";

  helloUser.textContent =
    `Hello, ${savedName} `;
}
saveNameBtn.addEventListener("click", () => {

  const name =
    nameInput.value.trim();

  if (name === "") return;

  localStorage.setItem("username", name);

  helloUser.textContent =
    `Hello, ${name} `;

  setupScreen.style.display = "none";

  musicPlayer.style.display = "block";
});
audio.addEventListener("loadedmetadata", () => {

  const savedTime =
    localStorage.getItem("currentTime");

  if (savedTime) {

    audio.currentTime = savedTime;
  }
});
fileInput.addEventListener("change", (event) => {

  const files = event.target.files;

  if (files.length > 0) {

    const file = files[0];

    const fileURL =
      URL.createObjectURL(file);

    audio.src = fileURL;

    songTitle.textContent =
      file.name;

    songArtist.textContent =
      "Local File";

    cover.src =
      "https://cdn-icons-png.flaticon.com/512/3659/3659899.png";

    audio.play();

    play.textContent = "Pause";

    cover.classList.add("rotate");
  }
});