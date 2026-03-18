/* =========================
   MOBILE NAV
========================= */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.addEventListener("click", (event) => {
    const clickedInsideNav = navLinks.contains(event.target);
    const clickedMenuBtn = menuBtn.contains(event.target);

    if (!clickedInsideNav && !clickedMenuBtn) {
      navLinks.classList.remove("show");
    }
  });
}

/* =========================
   SEARCH FOR MUSIC PAGE
========================= */
const searchInput = document.getElementById("searchInput");
const trackItems = document.querySelectorAll(".track-item");

if (searchInput && trackItems.length) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.trim().toLowerCase();

    trackItems.forEach((item) => {
      const title = (item.dataset.title || "").toLowerCase();

      if (title.includes(value)) {
        item.classList.remove("hidden-track");
      } else {
        item.classList.add("hidden-track");
      }
    });
  });
}

/* =========================
   REAL PLAYER FOR MUSIC PAGE
========================= */
const mainAudio = document.getElementById("mainAudio");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerCover = document.getElementById("playerCover");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const nowPlaying = document.getElementById("nowPlaying");
const playFeaturedBtn = document.getElementById("playFeaturedBtn");
const pauseFeaturedBtn = document.getElementById("pauseFeaturedBtn");

let currentTrackIndex = 0;

const tracks = Array.from(document.querySelectorAll(".track-item")).map((item) => ({
  title: item.dataset.title || "",
  artist: item.dataset.artist || "RAJ",
  cover: item.dataset.cover || "",
  src: item.dataset.src || "",
  element: item
}));

function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updateActiveTrack() {
  document.querySelectorAll(".track-item").forEach((item, index) => {
    if (index === currentTrackIndex) {
      item.classList.add("active-track");
    } else {
      item.classList.remove("active-track");
    }
  });
}

function loadTrack(index, autoplay = false) {
  if (!tracks.length || !mainAudio) return;

  currentTrackIndex = index;
  const track = tracks[currentTrackIndex];

  mainAudio.src = track.src;

  if (playerTitle) playerTitle.textContent = track.title;
  if (playerArtist) playerArtist.textContent = track.artist;

  if (playerCover) {
    playerCover.src = track.cover;
    playerCover.alt = `${track.title} cover`;
  }

  if (nowPlaying) {
    nowPlaying.innerHTML = `
      <strong>${track.title}</strong>
      <span>${track.artist}</span>
    `;
  }

  updateActiveTrack();

  if (autoplay) {
    mainAudio.play().catch(() => {});
  }
}

function playTrack(index) {
  loadTrack(index, true);
}

function togglePlayPause() {
  if (!mainAudio) return;

  if (!mainAudio.src && tracks.length) {
    loadTrack(currentTrackIndex, true);
    return;
  }

  if (mainAudio.paused) {
    mainAudio.play().catch(() => {});
  } else {
    mainAudio.pause();
  }
}

document.querySelectorAll(".play-track-btn").forEach((button, index) => {
  button.addEventListener("click", () => {
    playTrack(index);
  });
});

if (playPauseBtn) {
  playPauseBtn.addEventListener("click", togglePlayPause);
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    if (!tracks.length) return;
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex, true);
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (!tracks.length) return;
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex, true);
  });
}

if (playFeaturedBtn) {
  playFeaturedBtn.addEventListener("click", () => {
    playTrack(0);
  });
}

if (pauseFeaturedBtn && mainAudio) {
  pauseFeaturedBtn.addEventListener("click", () => {
    mainAudio.pause();
  });
}

if (mainAudio) {
  mainAudio.addEventListener("play", () => {
    if (playPauseBtn) playPauseBtn.textContent = "❚❚";
  });

  mainAudio.addEventListener("pause", () => {
    if (playPauseBtn) playPauseBtn.textContent = "▶";
  });

  mainAudio.addEventListener("loadedmetadata", () => {
    if (durationEl) durationEl.textContent = formatTime(mainAudio.duration);
  });

  mainAudio.addEventListener("timeupdate", () => {
    if (currentTimeEl) currentTimeEl.textContent = formatTime(mainAudio.currentTime);

    if (progressBar && mainAudio.duration) {
      progressBar.value = (mainAudio.currentTime / mainAudio.duration) * 100;
    }
  });

  mainAudio.addEventListener("ended", () => {
    if (!tracks.length) return;
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex, true);
  });
}

if (progressBar && mainAudio) {
  progressBar.addEventListener("input", () => {
    if (mainAudio.duration) {
      mainAudio.currentTime = (progressBar.value / 100) * mainAudio.duration;
    }
  });
}

if (volumeBar && mainAudio) {
  volumeBar.addEventListener("input", () => {
    mainAudio.volume = volumeBar.value / 100;
  });
}

if (tracks.length && mainAudio) {
  loadTrack(0, false);
}

/* =========================
   STARFIELD
========================= */
const starfield = document.getElementById("starfield");

if (starfield) {
  const layers = [];
  const layerConfigs = [
    { count: 90, speed: 0.012, className: "layer-back" },
    { count: 55, speed: 0.022, className: "layer-mid" },
    { count: 25, speed: 0.04, className: "layer-front" }
  ];

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  function createStars() {
    layerConfigs.forEach((config) => {
      const layer = document.createElement("div");
      layer.className = `star-layer ${config.className}`;
      layer.dataset.speed = config.speed;

      for (let i = 0; i < config.count; i++) {
        const star = document.createElement("span");
        const random = Math.random();

        star.className = "star";

        if (random < 0.65) {
          star.classList.add("small");
        } else if (random < 0.92) {
          star.classList.add("medium");
        } else {
          star.classList.add("large");
        }

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDuration = `${2 + Math.random() * 4}s`;
        star.style.animationDelay = `${Math.random() * 4}s`;

        layer.appendChild(star);
      }

      starfield.appendChild(layer);
      layers.push(layer);
    });
  }

  function animateParallax() {
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    layers.forEach((layer) => {
      const speed = parseFloat(layer.dataset.speed);
      const moveX = (currentX - centerX) * speed;
      const moveY = (currentY - centerY) * speed;
      layer.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
    });

    requestAnimationFrame(animateParallax);
  }

  function createShootingStar() {
    const shootingStar = document.createElement("div");
    shootingStar.className = "shooting-star";

    const startX = Math.random() * window.innerWidth * 0.8;
    const startY = Math.random() * window.innerHeight * 0.35;

    shootingStar.style.left = `${startX}px`;
    shootingStar.style.top = `${startY}px`;

    starfield.appendChild(shootingStar);

    setTimeout(() => {
      shootingStar.remove();
    }, 4000);
  }

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      mouseX = e.touches[0].clientX;
      mouseY = e.touches[0].clientY;
    }
  }, { passive: true });

  createStars();
  animateParallax();
  setInterval(createShootingStar, 2600);
}
const introOverlayFixed = document.getElementById("introOverlay");
const skipIntroFixed = document.getElementById("skipIntroFixed");

function closeFixedIntro() {
  if (!introOverlayFixed) return;
  introOverlayFixed.classList.add("hide");
  setTimeout(() => {
    introOverlayFixed.style.display = "none";
  }, 700);
}

if (introOverlayFixed) {
  setTimeout(() => {
    closeFixedIntro();
  }, 4500);
}

if (skipIntroFixed) {
  skipIntroFixed.addEventListener("click", closeFixedIntro);
}