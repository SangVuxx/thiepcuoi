(() => {
  const album = document.querySelector('section[aria-labelledby="album-title"]');
  if (!album) return;

  const track = album.querySelector(".gallery-grid");
  const slides = [...track.querySelectorAll(".gallery-item")];
  if (slides.length < 2) return;

  const controls = album.querySelector(".album-controls");
  const previous = controls.querySelector("[data-previous]");
  const next = controls.querySelector("[data-next]");
  const counter = controls.querySelector("[role=status]");
  album.classList.add("album-ready");
  controls.hidden = false;

  function centeredIndex() {
    const center = track.scrollLeft + track.clientWidth / 2;
    const distance = slide => Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
    return slides.reduce((best, slide, i) => distance(slide) < distance(slides[best]) ? i : best, 0);
  }

  function refresh() {
    const index = centeredIndex();
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    const label = (index + 1) + " / " + slides.length;
    if (counter.textContent !== label) counter.textContent = label;
  }

  function move(step) {
    const slide = slides[centeredIndex() + step];
    if (slide) track.scrollTo({ left: slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2 });
  }

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  track.addEventListener("scroll", refresh, { passive: true });
  window.addEventListener("resize", refresh);
  refresh();
})();
