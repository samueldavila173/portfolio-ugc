// Los TikToks enlazan a la publicación original. El UGC se reproduce aquí.
if (location.search === "?movil") {
  document.documentElement.classList.add("mobile-preview");
}
// Para añadir otro ejemplo, copia una fila en la galería correspondiente.
const ugc = [
  { title: "Voz en off", cover: "voz-en-off.webp", id: "1fcqUgacFOxAl4Y7t6WXKfZimw0hinSgc" },
  { title: "Demostración", cover: "product-showcase.webp", id: "15Q6O-1q5XRzU1ASNXvfWjcLt57TowwO1" },
  { title: "Lifestyle", cover: "lifestyle.webp", id: "1_-N1wlf1djd5PUquYPNrR78AJP58QYUs" },
  { title: "A cámara", cover: "talking-ahead.webp", id: "1eYqyEzq6fsMUPnUIVnNekv-dXXUTr63k" }
];
const organic = [
  { title: "1,7 M", cover: "1.7m.webp", id: "7686215946263989526" },
  { title: "1,5 M", cover: "1.5m.webp", id: "7666150507009953046" },
  { title: "906 mil", cover: "906k.webp", id: "7667232427605069078" },
  { title: "800 mil", cover: "800k.webp", id: "7587084146011426070" }
];

const find = (selector) => document.querySelector(selector);
const menuButton = find("#menu-button");
const menuOpen = () => menuButton.getAttribute("aria-expanded") === "true";
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}
menuButton.addEventListener("click", () => setMenu(!menuOpen()));
document.addEventListener("click", e => {
  if (menuOpen() && !menuButton.contains(e.target)) setMenu(false);
});
document.addEventListener("focusin", e => {
  if (!find(".top").contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menuOpen()) {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia("(min-width: 940px)").addEventListener("change", () => setMenu(false));

// Ondas y navegación de las colaboraciones
document.querySelectorAll(".campaign .waves").forEach(waves => {
  for (let i = 0; i < 10; i++) {
    const wave = document.createElement("i");
    wave.style.transform = "translateY(" + (i * 2.7) + "%) rotate(" + (i * 1.35) + "deg)";
    waves.appendChild(wave);
  }
});

function initCampaigns() {
  const section = document.getElementById("colaboraciones");
  const track = section?.querySelector(".campaign-track");
  if (!track) return;

  const cards = Array.from(track.querySelectorAll(".campaign"));
  if (cards.length < 2) return;

  const controls = section.querySelector(".campaign-controls");
  const bar = controls.querySelector(".campaign-dots");
  const [prev, next] = controls.querySelectorAll(".campaign-arrows button");
  const last = cards.length - 1;
  let active = -1;

  function goToCard(index) {
    // Solo se desplaza la fila, sin mover la página en vertical.
    const card = cards[index];
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft });
  }

  const dots = cards.map((card, index) => {
    const name = card.querySelector("h3").textContent.trim();
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Mostrar " + name + ", " + (index + 1) + " de " + cards.length);
    dot.setAttribute("aria-controls", track.id);
    dot.addEventListener("click", () => goToCard(index));
    bar.appendChild(dot);
    return dot;
  });

  function syncControls() {
    const center = track.scrollLeft + track.clientWidth / 2;
    const distance = card => Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
    const nearest = cards.reduce((a, b) => distance(a) <= distance(b) ? a : b);
    const index = cards.indexOf(nearest);
    if (index === active) return;
    dots[active]?.removeAttribute("aria-current");
    active = index;
    dots[active].setAttribute("aria-current", "true");
    prev.setAttribute("aria-disabled", String(active === 0));
    next.setAttribute("aria-disabled", String(active === last));
  }

  prev.addEventListener("click", () => goToCard(active - 1));
  next.addEventListener("click", () => goToCard(active + 1));
  track.addEventListener("scroll", syncControls, { passive: true });
  section.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = active + step;
    if (!cards[index]) return;
    if (bar.contains(event.target)) dots[index].focus({ preventScroll: true });
    if (event.target.closest(".campaign")) {
      cards[index].querySelector(".watch").focus({ preventScroll: true });
    }
    goToCard(index);
  });

  controls.hidden = false;
  syncControls();
  if ("ResizeObserver" in window) {
    new ResizeObserver(syncControls).observe(track);
  }
}

initCampaigns();

const player = find("#player");
const screenArea = find("#screen");
const nextButton = find("#next-video");
const source = find("#open-source");
let activeIndex = 0;
const tiktokURL = id => "https://www.tiktok.com/@samudavila_/video/" + id;
const driveURL = id => "https://drive.google.com/file/d/" + id;
function showUGC(index) {
  activeIndex = index;
  const item = ugc[index];
  find("#player-label").textContent = "Portfolio UGC · " + (index + 1) + " / " + ugc.length;
  find("#player-title").textContent = item.title;
  nextButton.hidden = ugc.length === 1;
  source.href = driveURL(item.id) + "/view";
  const frame = document.createElement("iframe");
  frame.title = "Portfolio UGC · " + item.title;
  frame.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
  frame.allowFullscreen = true;
  frame.src = driveURL(item.id) + "/preview";
  screenArea.style.backgroundImage = 'url("assets/' + item.cover + '")';
  screenArea.replaceChildren(frame);
  if (!player.open) player.showModal();
}
function renderGallery(target, items, kind) {
  items.forEach((item, index) => {
    const link = document.createElement("a");
    const organicClip = kind === "organic";
    link.href = organicClip ? tiktokURL(item.id) : driveURL(item.id) + "/view";
    link.className = "clip";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Reproducir " + (organicClip ? "TikTok con " + item.title + " visualizaciones" : "UGC · " + item.title));
    link.innerHTML =
      '<img src="assets/' + item.cover + '" loading="lazy" alt="" width="360" height="640">' +
      '<span class="play"><svg aria-hidden="true"><use href="#play"/></svg></span>' +
      '<span class="clip-info"><span class="clip-name">' + item.title + '</span>' +
      (organicClip ? '<span class="clip-kind">visualizaciones</span>' : '') + '</span>';
    if (!organicClip) {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !player.showModal) return;
        event.preventDefault();
        showUGC(index);
      });
    }
    find(target).appendChild(link);
  });
}
renderGallery("#ugc-grid", ugc, "ugc");
renderGallery("#organic-grid", organic, "organic");
nextButton.addEventListener("click", () => showUGC((activeIndex + 1) % ugc.length));
find("#close-video").addEventListener("click", () => player.close());
player.addEventListener("click", event => {
  const box = player.getBoundingClientRect();
  if (event.target === player && (event.clientX<box.left || event.clientX>box.right ||
    event.clientY<box.top || event.clientY>box.bottom)) player.close();
});
player.addEventListener("close", () => screenArea.replaceChildren());

let clearFeedback;
find("#copy").addEventListener("click", async () => {
  const email = find(".mail-row a");
  const feedback = find("#feedback");
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    feedback.textContent = "Correo copiado";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = "Copia el correo seleccionado";
  }
  clearTimeout(clearFeedback);
  clearFeedback=setTimeout(() => feedback.textContent="", 2600);
});

// Destaca la sección que se está leyendo en el menú.
const sections = Array.from(document.querySelectorAll('#menu a')).map(link => ({
  link, section: document.getElementById(link.hash.slice(1))
}));
let lastActive;
function updateMenu(){
  const y = window.innerHeight * .38;
  const active = find("#contacto").getBoundingClientRect().top < y ? null :
    sections.filter(row => row.section.getBoundingClientRect().top <= y).pop();
  if (lastActive === active) return;
  lastActive?.link.removeAttribute('aria-current');
  active?.link.setAttribute('aria-current','location');
  lastActive = active;
}
document.addEventListener('scroll', updateMenu, {passive:true});
updateMenu();
