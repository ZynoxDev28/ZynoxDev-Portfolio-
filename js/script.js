const copyButton = document.getElementById("copyDiscord");
const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

document.getElementById("year").textContent = new Date().getFullYear();

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("zynox2811");
    toast.textContent = "Discord username copied";
  } catch {
    toast.textContent = "Discord username: zynox2811";
  }
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Hide the "coming soon" layer only when the corresponding video file loads.
document.querySelectorAll(".project-card").forEach(card => {
  const video = card.querySelector("video");
  const placeholder = card.querySelector(".video-placeholder");
  video.addEventListener("loadedmetadata", () => {
    placeholder.hidden = true;
  });
  video.addEventListener("error", () => {
    placeholder.hidden = false;
  });
  // A missing source file triggers an error; the placeholder remains visible.
  video.load();
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
