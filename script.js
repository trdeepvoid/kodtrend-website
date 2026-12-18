const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Menüyü aç");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
// Play the brand intro once per browser tab; visitors can skip at any time.
const intro = document.querySelector("#brand-intro");
const introVideo = document.querySelector("#intro-video");
const introSkip = document.querySelector("#intro-skip");
if (intro && introVideo && introSkip) {
  const closeIntro = () => {
    if (intro.classList.contains("is-leaving")) return;
    intro.classList.add("is-leaving");
    document.body.classList.remove("intro-active");
    try { sessionStorage.setItem("kodtrend-intro-seen", "1"); } catch (_) {}
    window.setTimeout(() => intro.remove(), 700);
    introVideo.pause();
  };
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem("kodtrend-intro-seen") === "1"; } catch (_) {}
  if (alreadySeen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    intro.remove();
  } else {
    document.body.classList.add("intro-active");
    introSkip.addEventListener("click", closeIntro);
    introVideo.addEventListener("ended", closeIntro, { once: true });
    introVideo.addEventListener("error", closeIntro, { once: true });
    window.setTimeout(() => {
      if (intro.isConnected && !intro.classList.contains("is-leaving") && introVideo.paused) closeIntro();
    }, 5000);
    const playAttempt = introVideo.play();
    if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(closeIntro);
  }
}
