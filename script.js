// Lets the CSS know JavaScript is running
document.documentElement.classList.add("js");

const main = document.getElementById("main");
const hero = document.getElementById("hero");
const canvas = document.getElementById("wave");
const pen = canvas.getContext("2d");
const equalizer = document.getElementById("equalizer");

// True when the visitor has asked their device for less motion
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const CORNER = 24; // how round the bends in the line are

/* ---------- Shared measurements ---------- */

// Finds where the calm line runs: just left and just right of the text
function getRails() {
  const box = document.querySelector("#about .wrap").getBoundingClientRect();
  const gap = parseFloat(getComputedStyle(document.querySelector(".timeline li"), "::before").left);
  const distance = Math.abs(gap) - 7; // 7 is half of a timeline dot
  return { left: box.left - distance, right: box.right + distance };
}

// The height of the wave's middle, measured from the top of the hero screen
function getWaveY() {
  return canvas.clientHeight * 0.76;
}

/* ---------- 1. The wave: from noise to calm ---------- */

let waveOnScreen = true;
let frame = null;
let waveEnd = 0;

// Each strand of the wave: colour, size, speed and starting point
const strands = [
  { color: "59, 130, 246", size: 1.0, speed: 1.0, start: 0 }, // this one stays
  { color: "59, 130, 246", size: 0.8, speed: 1.4, start: 2 },
  { color: "96, 165, 250", size: 0.6, speed: 0.8, start: 4 },
  { color: "59, 130, 246", size: 1.1, speed: 0.6, start: 1 },
  { color: "239, 68, 68", size: 0.5, speed: 1.2, start: 3 }, // tiny touch of red
];

function resizeWave() {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * sharp;
  canvas.height = canvas.clientHeight * sharp;
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
  waveEnd = getRails().right - CORNER;
}

// 0 = full noise at the top of the page, 1 = calm
function getCalm() {
  if (lessMotion.matches) return 1;
  const distance = hero.offsetHeight - canvas.clientHeight;
  return Math.min(window.scrollY / (distance * 0.9), 1);
}

function drawWave(time) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const noise = (1 - getCalm()) ** 1.5;
  const middle = getWaveY();
  const t = lessMotion.matches ? 0 : time / 1000;

  pen.clearRect(0, 0, width, height);

  strands.forEach(function (strand, index) {
    const strength = index === 0 ? 1 : noise; // the other strands fade away
    if (strength < 0.01) return;

    pen.beginPath();
    for (let x = 0; x <= waveEnd; x += 2) {
      const place = x / waveEnd; // 0 at the left, 1 at the right
      const taper = Math.sin(Math.PI * place ** 1.4) ** 2; // flat at both ends
      const move = t * strand.speed + strand.start;

      // Mixing slow and fast waves makes it look messy
      const messy =
        Math.sin(x * 0.012 + move * 1.3) * 0.5 +
        Math.sin(x * 0.041 - move * 2.1) * 0.3 +
        Math.sin(x * 0.13 + move * 3.7) * 0.25 * Math.sin(x * 0.009 + move);

      const y = middle + messy * taper * noise * strand.size * height * 0.27;
      pen.lineTo(x, y);
    }

    // A wide faint stroke makes the glow, a thin one makes the line
    pen.lineJoin = "round";
    pen.strokeStyle = `rgba(${strand.color}, ${0.16 * strength})`;
    pen.lineWidth = 10;
    pen.stroke();
    pen.strokeStyle = `rgba(${strand.color}, ${index === 0 ? 1 : 0.7 * strength})`;
    pen.lineWidth = index === 0 ? 2 : 1.5;
    pen.stroke();
  });
}

function animateWave(time) {
  drawWave(time);
  frame = requestAnimationFrame(animateWave);
}

// Runs the wave only when it is on screen and motion is allowed
function updateWave() {
  cancelAnimationFrame(frame);
  if (lessMotion.matches) {
    drawWave(0);
  } else if (waveOnScreen) {
    frame = requestAnimationFrame(animateWave);
  }
}

new IntersectionObserver(function (entries) {
  waveOnScreen = entries[entries.length - 1].isIntersecting;
  updateWave();
}).observe(canvas);

/* ---------- 2. The calm line down the page ---------- */

const linePaths = document.querySelectorAll("#calmLine path");
const lineEnd = document.querySelector(".line-end");
let lineLength = 0;

// Builds the line from the real positions of the sections
function buildLine() {
  const pageTop = main.getBoundingClientRect().top;
  const { left, right } = getRails();
  const r = CORNER;

  // Top and bottom of an element, measured from the top of the page
  function edges(selector) {
    const box = document.querySelector(selector).getBoundingClientRect();
    return { top: box.top - pageTop, bottom: box.bottom - pageTop };
  }

  const about = edges("#about .wrap");
  const journey = edges("#journey .wrap");
  const made = edges("#made .wrap");
  const bars = edges("#equalizer");
  const hello = edges("#contactHeading");

  const start = hero.offsetHeight - canvas.clientHeight + getWaveY();
  const barsY = (bars.top + bars.bottom) / 2;
  const endY = (hello.top + hello.bottom) / 2;

  // A soft S-shaped curve from one side of the page to the other
  function sweep(fromX, toX, fromY, toY) {
    const half = (fromY + toY) / 2;
    return `V ${fromY} C ${fromX} ${half} ${toX} ${half} ${toX} ${toY}`;
  }

  const shape = [
    `M ${right - r} ${start} Q ${right} ${start} ${right} ${start + r}`, // leave the wave
    sweep(right, left, about.bottom + 10, journey.top - 10), // cross to the journey
    sweep(left, right, journey.bottom + 10, made.top - 10), // cross to the cards
    `V ${barsY - r} Q ${right} ${barsY} ${right - r} ${barsY}`, // turn into the equalizer
    `H ${left + r} Q ${left} ${barsY} ${left} ${barsY + r}`, // and out of it
    `V ${endY}`, // finish at "Say hello"
  ].join(" ");

  linePaths.forEach((path) => path.setAttribute("d", shape));
  lineEnd.setAttribute("cx", left);
  lineEnd.setAttribute("cy", endY);

  lineLength = linePaths[0].getTotalLength();
  linePaths.forEach((path) => (path.style.strokeDasharray = lineLength));
  drawLine();
}

// Shows the line only as far as the visitor has scrolled
function drawLine() {
  const screen = window.innerHeight;
  const heroPinned = window.scrollY < hero.offsetHeight - canvas.clientHeight;
  const atBottom = window.scrollY + screen >= document.documentElement.scrollHeight - 5;
  let shown = 0;

  if (lessMotion.matches || atBottom) {
    shown = lineLength;
  } else if (!heroPinned) {
    // Halve the search again and again to find the length at this height
    const targetY = window.scrollY + screen * 0.7;
    let low = 0;
    let high = lineLength;
    for (let i = 0; i < 14; i++) {
      const middle = (low + high) / 2;
      if (linePaths[0].getPointAtLength(middle).y < targetY) low = middle;
      else high = middle;
    }
    shown = high;
  }

  linePaths.forEach((path) => (path.style.strokeDashoffset = lineLength - shown));
  lineEnd.classList.toggle("show", shown > lineLength - 5);
}

window.addEventListener("scroll", drawLine, { passive: true });

/* ---------- 3. The equalizer ---------- */

for (let i = 0; i < 40; i++) {
  const bar = document.createElement("span");
  const shape = Math.sin((i / 39) * Math.PI); // taller in the middle
  bar.style.setProperty("--low", 0.05 + shape * 0.12);
  bar.style.setProperty("--high", 0.1 + shape * (0.4 + 0.45 * Math.abs(Math.sin(i * 1.7))));
  bar.style.animationDelay = `${-((i * 0.37) % 3.2)}s`;
  equalizer.append(bar);
}

// Plays only while it is on screen
new IntersectionObserver(function (entries) {
  equalizer.classList.toggle("playing", entries[entries.length - 1].isIntersecting);
}).observe(equalizer);

/* ---------- 4. The number that counts up once ---------- */

const count = document.getElementById("count");
const FINAL_NUMBER = 14983;

function countUp() {
  const begin = performance.now();

  function step(now) {
    const progress = Math.min(Math.max(now - begin, 0) / 1800, 1);
    const eased = 1 - (1 - progress) ** 3; // fast, then slow
    count.textContent = Math.round(FINAL_NUMBER * eased).toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

if (!lessMotion.matches) {
  count.textContent = "0";
  new IntersectionObserver(
    function (entries, observer) {
      if (!entries[entries.length - 1].isIntersecting) return;
      observer.disconnect(); // so it only happens once
      countUp();
    },
    { threshold: 0.5 }
  ).observe(count);
}

/* ---------- 5. Soft fade-in ---------- */

const fader = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      fader.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -10% 0px" }
);
document.querySelectorAll(".fade").forEach((item) => fader.observe(item));

/* ---------- Start, and redo the measurements when the layout changes ---------- */

function refresh() {
  resizeWave();
  updateWave();
  buildLine();
}

new ResizeObserver(refresh).observe(main);
lessMotion.addEventListener("change", refresh);
refresh();
