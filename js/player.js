window.MetalPlayer = (() => {
  let tracks = [];
  let currentIndex = 0;

  function init() {
    tracks = window.SITE_DATA.tracks || [];
    const audio = document.getElementById("audio");
    const playButton = document.getElementById("playTrack");
    const progress = document.getElementById("progress");
    const volume = document.getElementById("volume");
    audio.volume = Number(volume.value);

    if (!tracks.length) {
      playButton.disabled = true;
      playButton.setAttribute("aria-label", "재생 가능한 곡 없음");
      document.getElementById("trackTitle").textContent = "THE LEGENDARY TRACKS";
      document.getElementById("trackArtist").textContent = "NO AUDIO REGISTERED";
      return;
    }

    loadTrack(0);
    playButton.disabled = false;
    progress.disabled = false;
    playButton.addEventListener("click", togglePlay);
    document.getElementById("prevTrack").addEventListener("click", () => changeTrack(-1));
    document.getElementById("nextTrack").addEventListener("click", () => changeTrack(1));

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", updateProgress);
    audio.addEventListener("ended", () => changeTrack(1));
    progress.addEventListener("input", () => {
      if (Number.isFinite(audio.duration)) audio.currentTime = (progress.value / 100) * audio.duration;
    });
    volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
  }

  function loadTrack(index) {
    currentIndex = (index + tracks.length) % tracks.length;
    const track = tracks[currentIndex];
    const audio = document.getElementById("audio");
    audio.src = track.src;
    audio.load();
    document.getElementById("trackTitle").textContent = track.title;
    document.getElementById("trackArtist").textContent = track.artist || "MYUNG-GIL METAL ARCHIVE";
    document.getElementById("playTrack").textContent = "▶";
    document.getElementById("playTrack").setAttribute("aria-label", "재생");

    const art = document.getElementById("playerArt");
    art.style.backgroundImage = "";
    art.style.backgroundSize = "";
    art.style.backgroundPosition = "";
    if (track.cover) {
      art.style.backgroundImage = `linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.25)),url("${track.cover}")`;
      art.style.backgroundSize = "cover";
      art.style.backgroundPosition = "center";
    }
  }

  function changeTrack(direction) {
    const wasPlaying = !document.getElementById("audio").paused;
    loadTrack(currentIndex + direction);
    if (wasPlaying) document.getElementById("audio").play().catch(() => {});
  }

  async function togglePlay() {
    const audio = document.getElementById("audio");
    const button = document.getElementById("playTrack");
    if (audio.paused) {
      try {
        await audio.play();
        button.textContent = "Ⅱ";
        button.setAttribute("aria-label", "일시정지");
      } catch (_) {
        button.textContent = "▶";
        button.setAttribute("aria-label", "재생");
      }
    } else {
      audio.pause();
      button.textContent = "▶";
      button.setAttribute("aria-label", "재생");
    }
  }

  function updateProgress() {
    const audio = document.getElementById("audio");
    const progress = document.getElementById("progress");
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    progress.value = duration ? (current / duration) * 100 : 0;
    document.getElementById("elapsedTime").textContent = formatTime(current);
    document.getElementById("durationTime").textContent = formatTime(duration);
  }

  function formatTime(seconds) {
    if (!seconds) return "00:00";
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  return { init };
})();
