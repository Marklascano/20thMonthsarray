/* ============================================================
   ✏️  EDIT EVERYTHING IN THIS CONFIG TO MAKE IT YOURS
   ============================================================ */
const CONFIG = {
    nameOne: "Mark",
    nameTwo: "Hanna",

    // When did you two start? (YYYY-MM-DDTHH:MM:SS)
    startDate: "2025-01-06T00:00:00",

    milestones: [{
            date: "January 6",
            title: "The Beginning",
            text: "This is where it all started — the day we became us."
        },
        {
            date: "February 14",
            title: "Our First Valentine's",
            text: "Just a simple date, but it felt like everything, because it was with you."
        },
        {
            date: "March 17",
            title: "my first celebrate together in my birthday",
            text: "This is the very first time i celebrate my birthday with you by my side, and it became one of the happiest moments of my life"
        }
    ],

    // Leave `img` empty ("") to show a placeholder card, or set it to
    // a real image path like "photos/date-night.jpg"
    photos: [
        { caption: "Our First Date 💛", img: "photos/photo1.jpg", tone: "" },
        { caption: "Always Together", img: "photos/photo2.jpeg", tone: "" },
        { caption: "Our Little banding ", img: "photos/photo3.jpeg", tone: "" },
        { caption: "Every Time With You", img: "photos/photo4.jpeg", tone: "linear-gradient(135deg,#2b1f2a,#b3576a)" }
    ],

    loveLetter: `My love,

Another month, another reason to be grateful that life brought you
into mine.

Thank you for every ordinary day you made feel special, for the
laughter, for the way you look out for me without ever needing to
say it out loud.

I hope we keep counting the months together — until we no longer
have to count them at all, because it's forever.

I love you more than words can say.`
};

/* ============================================================
   HELPERS
   ============================================================ */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function pad(n) { return String(n).padStart(2, "0"); }

function monthsSince(start, now) {
    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (now.getDate() < start.getDate()) months -= 1;
    return Math.max(months, 0);
}

/* ============================================================
   POPULATE CONTENT FROM CONFIG
   ============================================================ */
function populateContent() {
    document.getElementById("namesLine").textContent = `${CONFIG.nameOne} & ${CONFIG.nameTwo}`;

    const start = new Date(CONFIG.startDate);
    const now = new Date();

    document.getElementById("startDateLabel").textContent = start.toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const dayCount = Math.floor((now - start) / 86400000);
    document.getElementById("dayCount").textContent = Math.max(dayCount, 0);

    document.getElementById("monthCount").textContent = `#${monthsSince(start, now) + 1}`;

    // timeline
    const list = document.getElementById("timelineList");
    list.innerHTML = "";
    CONFIG.milestones.forEach((m) => {
        const li = document.createElement("li");
        li.className = "timeline-item reveal";
        li.innerHTML = `
      <span class="timeline-date">${m.date}</span>
      <h3 class="timeline-title">${m.title}</h3>
      <p class="timeline-text">${m.text}</p>
    `;
        list.appendChild(li);
    });

    // gallery
    const grid = document.getElementById("polaroidGrid");
    grid.innerHTML = "";
    CONFIG.photos.forEach((p, i) => {
                const tilt = (i % 2 === 0 ? -1 : 1) * (3 + (i % 3) * 2);
                const fig = document.createElement("figure");
                fig.className = "polaroid reveal";
                fig.style.setProperty("--tilt", `${tilt}deg`);
                fig.innerHTML = `
      <div class="polaroid-photo" style="--photo-bg:${p.tone || ""}">
        ${p.img ? `<img src="${p.img}" alt="${p.caption}">` : "add your photo here"}
      </div>
      <figcaption class="polaroid-caption">${p.caption}</figcaption>
    `;
    grid.appendChild(fig);
  });

  document.getElementById("letterSign").textContent = `— ${CONFIG.nameOne}`;
}

/* ============================================================
   ENVELOPE INTRO
   ============================================================ */
function initEnvelope(){
  const screen = document.getElementById("envelope-screen");
  const sealBtn = document.getElementById("sealBtn");

  function openEnvelope(){
    screen.classList.add("is-open");
    document.body.style.overflow = "";
    sealBtn.disabled = true;
  }

  sealBtn.addEventListener("click", openEnvelope);
  document.body.style.overflow = "hidden";

  // keep it accessible: Enter/Space already triggers click on a <button>
}

/* ============================================================
   AMBIENT FLOATING PETALS
   ============================================================ */
function initAmbientField(){
  if (prefersReducedMotion) return;
  const field = document.getElementById("ambientField");
  const glyphs = ["♡", "✦", "❀"];
  const count = 14;

  for (let i = 0; i < count; i++){
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = glyphs[i % glyphs.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.setProperty("--drift-x", `${(Math.random() * 80 - 40)}px`);
    el.style.animationDuration = `${8 + Math.random() * 8}s`;
    el.style.animationDelay = `${Math.random() * 8}s`;
    el.style.fontSize = `${0.8 + Math.random() * 0.9}rem`;
    field.appendChild(el);
  }
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal(){
  const items = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)){
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  items.forEach((el) => observer.observe(el));
}

/* ============================================================
   TYPEWRITER LETTER
   ============================================================ */
function initTypewriter(){
  const target = document.getElementById("letterBody");
  const text = CONFIG.loveLetter;

  if (prefersReducedMotion){
    target.textContent = text;
    return;
  }

  let started = false;

  function type(){
    if (started) return;
    started = true;

    let i = 0;
    const cursor = document.createElement("span");
    cursor.className = "type-cursor";

    function step(){
      target.textContent = text.slice(0, i);
      target.appendChild(cursor);
      i++;
      if (i <= text.length){
        requestAnimationFrame(() => setTimeout(step, 14));
      } else {
        cursor.remove();
      }
    }
    step();
  }

  if (!("IntersectionObserver" in window)){
    type();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        type();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  observer.observe(target);
}

/* ============================================================
   LIVE COUNTER (footer)
   ============================================================ */
function initLiveCounter(){
  const start = new Date(CONFIG.startDate);
  const daysEl = document.getElementById("liveDays");
  const hoursEl = document.getElementById("liveHours");
  const minutesEl = document.getElementById("liveMinutes");
  const secondsEl = document.getElementById("liveSeconds");

  function tick(){
    const diff = Math.max(Date.now() - start.getTime(), 0);
    const totalSeconds = Math.floor(diff / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days;
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  tick();
  setInterval(tick, 1000);
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  populateContent();
  initEnvelope();
  initAmbientField();
  initScrollReveal();
  initTypewriter();
  initLiveCounter();
});