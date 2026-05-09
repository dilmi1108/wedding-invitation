/* ═══════════════════════════════════
   Wedding invitation config
   ═══════════════════════════════════ */
const W = {
  groom: "Kavinda",
  bride: "Nethmi",
  date: new Date("2026-11-28T18:00:00"),
  venue: "Cinnamon Grand Colombo",
  addr: "77 Galle Road, Colombo 03, Sri Lanka",
  time: "6:00 PM — Onwards",
  photo: "",
  map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0272!2d79.84529!3d6.91659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sCinnamon%20Grand%20Colombo!5e0!3m2!1sen!2slk!4v1699000000000",
  agenda: [
    { t: "5:00 PM", n: "Guest Arrival", d: "Welcome drinks & mingling", i: "🥂" },
    { t: "6:00 PM", n: "Ceremony Begins", d: "The sacred wedding ceremony", i: "💍" },
    { t: "7:00 PM", n: "Ring Exchange & Vows", d: "Vows, ring exchange & blessings", i: "💒" },
    { t: "7:30 PM", n: "Photo Session", d: "Capture the beautiful moments", i: "📸" },
    { t: "8:00 PM", n: "Reception & Dinner", d: "Celebration feast begins", i: "🍽" },
    { t: "9:30 PM", n: "Cake Cutting", d: "Sweet celebration together", i: "🎂" },
    { t: "10:00 PM", n: "Dancing & Celebration", d: "Dance the night away", i: "🎶" },
  ],
};

function applyConfig() {
  const groom = W.groom;
  const bride = W.bride;

  ["cg", "hg"].forEach((id) => {
    document.getElementById(id).textContent = groom;
  });

  ["cb", "hb"].forEach((id) => {
    document.getElementById(id).textContent = bride;
  });

  document.getElementById("mrMrs").innerHTML = `Mr. ${groom} &amp; Mrs. ${bride}`;
  document.getElementById("vName").textContent = W.venue;
  document.getElementById("vAddr").innerHTML = W.addr.split(", ").join("<br>");
  document.getElementById("vTime").textContent = W.time;
  document.getElementById("ftTxt").innerHTML = `Made with Love &middot; ${groom} &amp; ${bride} &middot; 2025`;
  document.getElementById("mapFrame").src = W.map;

  if (W.photo) {
    const photoWrap = document.getElementById("photo");
    photoWrap.innerHTML = `<img src="${W.photo}" alt="${groom} & ${bride}">`;
  }

  buildTimeline();
  buildGCal();
}

function buildBokeh() {
  const container = document.getElementById("bokeh");
  const colors = ["200,153,47", "123,31,46", "212,131,26", "255,215,120"];

  for (let i = 0; i < 32; i++) {
    const light = document.createElement("div");
    light.className = "light";
    const size = Math.random() * 110 + 28;
    const opacity = (Math.random() * 0.18 + 0.05).toFixed(2);
    const color = colors[Math.floor(Math.random() * colors.length)];

    light.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;`
      + `background:radial-gradient(circle,rgba(${color},${opacity}) 0%,transparent 70%);`
      + `--dur:${(Math.random() * 13 + 8).toFixed(1)}s;--del:${(Math.random() * 9).toFixed(1)}s;`
      + `--blur:${(Math.random() * 18 + 7).toFixed(0)}px;--op:${opacity}`;

    container.appendChild(light);
  }

  for (let i = 0; i < 22; i++) {
    const star = document.createElement("div");
    star.className = "star";
    const size = Math.random() * 3 + 1.5;

    star.style.cssText = `width:${size}px;height:${size}px;background:#C8992F;`
      + `left:${Math.random() * 100}%;top:${Math.random() * 100}%;`
      + `--dur2:${(Math.random() * 3.5 + 1.8).toFixed(1)}s;--del2:${(Math.random() * 5).toFixed(1)}s`;

    container.appendChild(star);
  }
}

function openCard() {
  document.getElementById("card-screen").classList.add("closing");
  setTimeout(() => {
    document.getElementById("card-screen").style.display = "none";
    const main = document.getElementById("main");
    main.classList.add("show");
    setupReveal();
    document.querySelectorAll(".rv").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add("in");
      }
    });
  }, 860);
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".rv").forEach((el) => observer.observe(el));
}

function buildTimeline() {
  document.getElementById("timeline").innerHTML = W.agenda.map((item) => `
    <div class="tl-item">
      <div class="tl-dot">${item.i}</div>
      <div class="tl-body">
        <div class="tl-time">${item.t}</div>
        <div class="tl-title">${item.n}</div>
        <div class="tl-desc">${item.d}</div>
      </div>
    </div>`).join("");
}

function countdown() {
  function tick() {
    const diff = W.date - new Date();
    if (diff <= 0) {
      ["cdD", "cdH", "cdM", "cdS"].forEach((id) => {
        document.getElementById(id).textContent = "00";
      });
      return;
    }

    const pad = (value) => String(Math.floor(value)).padStart(2, "0");
    document.getElementById("cdD").textContent = pad(diff / 86400000);
    document.getElementById("cdH").textContent = pad((diff % 86400000) / 3600000);
    document.getElementById("cdM").textContent = pad((diff % 3600000) / 60000);
    document.getElementById("cdS").textContent = pad((diff % 60000) / 1000);
  }

  tick();
  setInterval(tick, 1000);
}

function buildGCal() {
  const formatDate = (date) => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const start = formatDate(W.date);
  const end = formatDate(new Date(W.date.getTime() + 4 * 3600000));

  document.getElementById("gcal").href =
    `https://calendar.google.com/calendar/render?action=TEMPLATE`
    + `&text=${encodeURIComponent("Wedding of " + W.groom + " & " + W.bride)}`
    + `&dates=${start}/${end}`
    + `&details=${encodeURIComponent("Please join us for this joyous occasion!")}`
    + `&location=${encodeURIComponent(W.addr)}`;
}

function doRSVP() {
  const name = document.getElementById("rsvpIn").value.trim();
  if (!name) {
    document.getElementById("rsvpIn").focus();
    return;
  }

  document.getElementById("rsvpForm").style.display = "none";
  const message = document.getElementById("rsvpMsg");
  message.textContent = `Dear ${name}, we can't wait to celebrate with you! 🌹`;
  message.classList.add("show");
}

function goRSVP() {
  document.getElementById("invitation").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("rsvpIn").focus(), 700);
}

function init() {
  document.getElementById("rsvpIn").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      doRSVP();
    }
  });

  applyConfig();
  buildBokeh();
  countdown();
}

init();
