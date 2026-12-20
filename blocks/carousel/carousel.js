export default function decorate(block) {
  const track = document.createElement("ul");
  track.className = "carousel-track";

  [...block.children].forEach((row) => {
    const slide = document.createElement("li");
    slide.className = "carousel-slide";
    while (row.firstElementChild) slide.append(row.firstElementChild);

    [...slide.children].forEach((cell) => {
      const isImage =
        cell.querySelector("picture") && cell.textContent.trim() === "";
      cell.className = isImage ? "carousel-slide-image" : "carousel-slide-body";
    });

    track.append(slide);
  });

  const prev = document.createElement("button");
  prev.type = "button";
  prev.className = "carousel-button";
  prev.setAttribute("aria-label", "Previous offers");
  prev.textContent = "\u2039";

  const next = document.createElement("button");
  next.type = "button";
  next.className = "carousel-button";
  next.setAttribute("aria-label", "Next offers");
  next.textContent = "\u203A";

  const nav = document.createElement("div");
  nav.className = "carousel-nav";
  nav.append(prev, next);

  function updateButtons() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= maxScroll - 1;
  }

  function scrollByOne(direction) {
    const slide = track.querySelector(".carousel-slide");
    if (!slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = slide.getBoundingClientRect().width + gap;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  prev.addEventListener("click", () => scrollByOne(-1));
  next.addEventListener("click", () => scrollByOne(1));
  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);

  block.textContent = "";
  block.append(track, nav);
  updateButtons();
}
