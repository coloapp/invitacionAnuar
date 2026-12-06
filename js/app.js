(() => {
  "use strict";

  const HERO_ROSTER = [
    {
      id: "iron",
      label: "Iron Tech",
      accent: "#ef4444",
      secondary: "#f5c451",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#f5c451" stroke-width="2"/><polygon points="16,8 23,21 9,21" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.22)"/><circle cx="16" cy="16" r="3" fill="#38bdf8"/></svg>`
    },
    {
      id: "cap",
      label: "Capitán Escudo",
      accent: "#3b82f6",
      secondary: "#ef4444",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#ef4444" stroke-width="3"/><circle cx="16" cy="16" r="7.5" stroke="#e2e8f0" stroke-width="2.5"/><circle cx="16" cy="16" r="4" fill="#3b82f6"/><path d="M16 12.5L17 15h2.6l-2.1 1.5.8 2.5-2.3-1.6-2.3 1.6.8-2.5-2.1-1.5H15z" fill="#fff"/></svg>`
    },
    {
      id: "thor",
      label: "Dios del Trueno",
      accent: "#38bdf8",
      secondary: "#a855f7",
      svg: `<svg viewBox="0 0 32 32" fill="none"><rect x="7" y="8" width="18" height="10" rx="2.5" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.18)"/><path d="M16 18v9" stroke="#f5c451" stroke-width="3" stroke-linecap="round"/><path d="M12 13h8" stroke="#bae6fd" stroke-width="1.6"/></svg>`
    },
    {
      id: "hulk",
      label: "Fuerza Gamma",
      accent: "#22c55e",
      secondary: "#86efac",
      svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M9 13c0-3 2.5-5 7-5s7 2 7 5v5c0 3.5-3 6-7 6s-7-2.5-7-6v-5z" stroke="#22c55e" stroke-width="2.2" fill="rgba(34,197,94,0.18)"/><path d="M13 13v3M16 12v4M19 13v3" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/></svg>`
    },
    {
      id: "widow",
      label: "Agente Sigilo",
      accent: "#f43f5e",
      secondary: "#fb7185",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#f43f5e" stroke-width="2"/><path d="M11 9h10l-4 7 4 7H11l4-7-4-7z" fill="rgba(244,63,94,0.32)" stroke="#fb7185" stroke-width="1.6"/></svg>`
    },
    {
      id: "hawkeye",
      label: "Arquero Táctico",
      accent: "#a855f7",
      secondary: "#c084fc",
      svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M9 22C10 12 14 8 22 9" stroke="#c084fc" stroke-width="2.4" stroke-linecap="round"/><path d="M9 22L23 8M18 8h5v5" stroke="#f5c451" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    }
  ];

  const cfg = window.INVITATION_CONFIG || {};
  let selectedHero = HERO_ROSTER[0];
  let soundEnabled = false;
  let audioCtx = null;

  function playHudTone(freq = 560, duration = 0.08) {
    if (!soundEnabled) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function hydrateConfig() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (cfg[key]) el.textContent = cfg[key];
    });

    if (cfg.protagonista) {
      document.title = `Invitación Avengers • 10 de Diciembre | ${cfg.protagonista}`;
    }

    const mapsBtn = document.getElementById("btn-maps");
    if (mapsBtn) {
      if (cfg.mapsUrl && cfg.mapsUrl.trim()) {
        mapsBtn.href = cfg.mapsUrl.trim();
        mapsBtn.target = "_blank";
        mapsBtn.rel = "noopener noreferrer";
        mapsBtn.textContent = "Abrir en Google Maps";
      } else {
        mapsBtn.href = "#rsvp";
        mapsBtn.removeAttribute("target");
        mapsBtn.textContent = "Ubicación pendiente";
      }
    }

    const gcalBtn = document.getElementById("btn-google-cal");
    if (gcalBtn) {
      gcalBtn.href = buildGoogleCalendarUrl();
    }
  }

  function renderItinerary() {
    const list = document.getElementById("timeline-list");
    if (!list) return;
    const items = Array.isArray(cfg.itinerario) ? cfg.itinerario : [];
    list.innerHTML = "";
    items.forEach((step) => {
      const li = document.createElement("li");
      li.className = "timeline-item";
      li.innerHTML = `
        <span class="timeline-time"></span>
        <div class="timeline-content">
          <h3></h3>
          <p></p>
        </div>
      `;
      li.querySelector(".timeline-time").textContent = step.hora || "--:--";
      li.querySelector("h3").textContent = step.titulo || "";
      li.querySelector("p").textContent = step.descripcion || "";
      list.appendChild(li);
    });
  }

  function startCountdown() {
    const targetMs = Date.parse(cfg.fechaISO || "2026-12-10T18:00:00-06:00");
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minEl = document.getElementById("cd-minutes");
    const secEl = document.getElementById("cd-seconds");
    const statusEl = document.getElementById("countdown-status");

    function pad(num) {
      return String(Math.max(0, num)).padStart(2, "0");
    }

    function update() {
      const diff = targetMs - Date.now();
      if (Number.isNaN(targetMs) || diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minEl.textContent = "00";
        secEl.textContent = "00";
        if (statusEl) statusEl.textContent = "¡MISIÓN EN CURSO!";
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;

      daysEl.textContent = pad(d);
      hoursEl.textContent = pad(h);
      minEl.textContent = pad(m);
      secEl.textContent = pad(s);
    }

    update();
    window.setInterval(update, 1000);
  }

  function renderHeroRoster() {
    const container = document.getElementById("hero-roster");
    if (!container) return;
    container.innerHTML = "";

    HERO_ROSTER.forEach((hero) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hero-choice";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", hero.id === selectedHero.id ? "true" : "false");
      btn.style.setProperty("--choice-color", hero.accent);
      if (hero.id === selectedHero.id) btn.classList.add("is-selected");
      btn.innerHTML = `${hero.svg}<span>${hero.label}</span>`;

      btn.addEventListener("click", () => {
        selectedHero = hero;
        playHudTone(680, 0.07);
        renderHeroRoster();
        updateDigitalPass();
      });

      container.appendChild(btn);
    });
  }

  function updateDigitalPass() {
    const nameInput = document.getElementById("guest-name");
    const countInput = document.getElementById("guest-count");
    const passEl = document.getElementById("shield-pass");
    const avatarEl = document.getElementById("pass-avatar");
    const heroNameEl = document.getElementById("pass-hero-name");
    const guestEl = document.getElementById("pass-guest-name");
    const guestsCountEl = document.getElementById("pass-guests-count");
    const codeEl = document.getElementById("pass-code");

    const rawName = (nameInput?.value || "").trim();
    const guestName = rawName ? rawName.toUpperCase() : "AGENTE INVITADO";
    const countVal = countInput?.value || "1";

    if (passEl) {
      passEl.style.setProperty("--hero-accent", selectedHero.accent);
      passEl.style.setProperty("--hero-secondary", selectedHero.secondary);
    }
    if (avatarEl) avatarEl.innerHTML = selectedHero.svg;
    if (heroNameEl) heroNameEl.textContent = selectedHero.label.toUpperCase();
    if (guestEl) guestEl.textContent = guestName;
    if (guestsCountEl) {
      guestsCountEl.textContent = countVal === "1" ? "1 lugar reservado" : `${countVal} lugares reservados`;
    }
    if (codeEl) {
      const seed = (rawName || selectedHero.id)
        .split("")
        .reduce((acc, ch) => acc + ch.charCodeAt(0), 120);
      codeEl.textContent = `AVG-1210-${String(seed % 900 + 100)}`;
    }
  }

  function buildRsvpMessage() {
    const name = (document.getElementById("guest-name")?.value || "").trim() || "Un recluta";
    const count = document.getElementById("guest-count")?.value || "1";
    const note = (document.getElementById("guest-note")?.value || "").trim();
    const lines = [
      `¡Hola! Confirmo mi asistencia a la misión de ${cfg.protagonista || "Doydo"} el 10 de diciembre 🛡️⚡`,
      `• Nombre: ${name}`,
      `• Vengador elegido: ${selectedHero.label}`,
      `• Asistentes: ${count}`
    ];
    if (note) lines.push(`• Mensaje: "${note}"`);
    return lines.join("\n");
  }

  function formatUtcCalendarStamp(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function getEventDates() {
    const start = new Date(cfg.fechaISO || "2026-12-10T18:00:00-06:00");
    const validStart = Number.isNaN(start.getTime()) ? new Date("2026-12-10T18:00:00-06:00") : start;
    const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);
    return { start: validStart, end };
  }

  function buildGoogleCalendarUrl() {
    const { start, end } = getEventDates();
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${cfg.titulo || "Invitación Avengers"} — ${cfg.protagonista || "Doydo"}`,
      dates: `${formatUtcCalendarStamp(start)}/${formatUtcCalendarStamp(end)}`,
      details: cfg.subtitulo || "Misión especial temática Avengers el 10 de diciembre.",
      location: `${cfg.lugarNombre || ""} ${cfg.direccion || ""}`.trim()
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadIcs() {
    const { start, end } = getEventDates();
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//InvitacionDoydo//Avengers10Dic//ES",
      "BEGIN:VEVENT",
      `UID:invitacion-doydo-20261210@shield`,
      `DTSTAMP:${formatUtcCalendarStamp(new Date())}`,
      `DTSTART:${formatUtcCalendarStamp(start)}`,
      `DTEND:${formatUtcCalendarStamp(end)}`,
      `SUMMARY:${cfg.titulo || "Invitación Avengers"} — ${cfg.protagonista || "Doydo"}`,
      `DESCRIPTION:${(cfg.subtitulo || "").replace(/\n/g, " ")}`,
      `LOCATION:${`${cfg.lugarNombre || ""} ${cfg.direccion || ""}`.trim()}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invitacion-avengers-10-diciembre.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadPassPng() {
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 960, 540);
    grad.addColorStop(0, "#0b142c");
    grad.addColorStop(1, "#060913");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 960, 540);

    ctx.strokeStyle = selectedHero.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 912, 492);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 20px Segoe UI, sans-serif";
    ctx.fillText("S.H.I.E.L.D. // AVENGERS PASS", 64, 82);

    const code = document.getElementById("pass-code")?.textContent || "AVG-1210";
    ctx.fillStyle = selectedHero.accent;
    ctx.textAlign = "right";
    ctx.fillText(code, 896, 82);

    ctx.textAlign = "left";
    ctx.fillStyle = selectedHero.secondary;
    ctx.font = "bold 24px Segoe UI, sans-serif";
    ctx.fillText(selectedHero.label.toUpperCase(), 64, 178);

    const guestName = document.getElementById("pass-guest-name")?.textContent || "AGENTE INVITADO";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 52px Segoe UI, sans-serif";
    ctx.fillText(guestName.slice(0, 22), 64, 248);

    const countText = document.getElementById("pass-guests-count")?.textContent || "1 lugar";
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "26px Segoe UI, sans-serif";
    ctx.fillText(`${countText}  •  10 DE DICIEMBRE DE 2026`, 64, 304);

    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 372);
    ctx.lineTo(896, 372);
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px Segoe UI, sans-serif";
    ctx.fillText("MISIÓN", 64, 420);
    ctx.fillText("HORA", 380, 420);
    ctx.fillText("ESTADO", 680, 420);

    ctx.fillStyle = "#f5c451";
    ctx.font = "bold 24px Segoe UI, sans-serif";
    ctx.fillText((cfg.protagonista || "Doydo").slice(0, 18), 64, 460);
    ctx.fillStyle = "#ffffff";
    ctx.fillText((cfg.horaTexto || "10 Dic").slice(0, 18), 380, 460);
    ctx.fillStyle = "#34d399";
    ctx.fillText("CONFIRMADO", 680, 460);

    const link = document.createElement("a");
    link.download = "pase-avengers-10-dic.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function initStarfieldCanvas() {
    const canvas = document.getElementById("cosmic-bg");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.8 + 0.5,
      vy: -(Math.random() * 0.00045 + 0.00012),
      color: Math.random() > 0.72 ? "rgba(245, 196, 81, 0.55)" : "rgba(56, 189, 248, 0.45)"
    }));

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        if (!reduceMotion) {
          p.y += p.vy;
          if (p.y < -0.02) p.y = 1.02;
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      if (!reduceMotion) window.requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  function wireEvents() {
    const soundBtn = document.getElementById("sound-toggle");
    soundBtn?.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.setAttribute("aria-pressed", String(soundEnabled));
      soundBtn.querySelector(".sound-icon").textContent = soundEnabled ? "🔊" : "🔇";
      if (soundEnabled) playHudTone(740, 0.1);
    });

    const reactorBtn = document.getElementById("reactor-trigger");
    reactorBtn?.addEventListener("click", () => {
      reactorBtn.classList.add("overdrive");
      playHudTone(520, 0.14);
      window.setTimeout(() => reactorBtn.classList.remove("overdrive"), 700);
    });

    document.getElementById("guest-name")?.addEventListener("input", updateDigitalPass);
    document.getElementById("guest-count")?.addEventListener("change", updateDigitalPass);
    document.getElementById("btn-download-ics")?.addEventListener("click", downloadIcs);
    document.getElementById("btn-download-pass")?.addEventListener("click", () => {
      playHudTone(820, 0.09);
      downloadPassPng();
    });

    const feedback = document.getElementById("rsvp-feedback");
    document.getElementById("btn-copy-rsvp")?.addEventListener("click", async () => {
      const msg = buildRsvpMessage();
      try {
        await navigator.clipboard.writeText(msg);
        if (feedback) feedback.textContent = "Mensaje de confirmación copiado al portapapeles.";
      } catch {
        if (feedback) feedback.textContent = "Listo: copia tu mensaje desde el formulario.";
      }
    });

    document.getElementById("rsvp-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("guest-name");
      if (!nameInput.value.trim()) {
        nameInput.focus();
        if (feedback) feedback.textContent = "Ingresa tu nombre o alias para emitir tu pase.";
        return;
      }

      playHudTone(760, 0.12);
      const statusEl = document.getElementById("pass-status");
      if (statusEl) statusEl.textContent = "PASE ACTIVADO ✓";

      const msg = buildRsvpMessage();
      const digits = (cfg.whatsappNumero || "").replace(/\D/g, "");
      if (digits) {
        window.open(`https://wa.me/${digits}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        if (feedback) feedback.textContent = "Abriendo WhatsApp con tu confirmación lista.";
      } else {
        try {
          await navigator.clipboard.writeText(msg);
          if (feedback) {
            feedback.textContent = "Pase activado y mensaje copiado (falta configurar whatsappNumero en js/config.js).";
          }
        } catch {
          if (feedback) feedback.textContent = "Pase activado. Configura whatsappNumero en js/config.js para envío directo.";
        }
      }
    });
  }

  hydrateConfig();
  renderItinerary();
  renderHeroRoster();
  updateDigitalPass();
  startCountdown();
  initStarfieldCanvas();
  wireEvents();
})();
