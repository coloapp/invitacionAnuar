(() => {
  "use strict";

  const HERO_ROSTER = [
    {
      id: "iron",
      label: "Iron Man",
      shortLabel: "Iron",
      power: "Armadura Stark",
      accent: "#dc2626",
      secondary: "#f59e0b",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#f59e0b" stroke-width="2.2"/><polygon points="16,8 23,21 9,21" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.25)"/><circle cx="16" cy="16" r="3" fill="#38bdf8"/></svg>`
    },
    {
      id: "cap",
      label: "Capitán América",
      shortLabel: "Cap",
      power: "Escudo Invencible",
      accent: "#2563eb",
      secondary: "#dc2626",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#ef4444" stroke-width="3"/><circle cx="16" cy="16" r="7.5" stroke="#cbd5e1" stroke-width="2.4"/><circle cx="16" cy="16" r="4.5" fill="#2563eb"/><path d="M16 12.5L17 15h2.6l-2.1 1.5.8 2.5-2.3-1.6-2.3 1.6.8-2.5-2.1-1.5H15z" fill="#ffffff"/></svg>`
    },
    {
      id: "thor",
      label: "Thor",
      shortLabel: "Thor",
      power: "Poder del Trueno",
      accent: "#0284c7",
      secondary: "#f59e0b",
      svg: `<svg viewBox="0 0 32 32" fill="none"><rect x="7" y="8" width="18" height="10" rx="2.5" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.24)"/><path d="M16 18v9" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><path d="M12 13h8" stroke="#e0f2fe" stroke-width="1.8"/></svg>`
    },
    {
      id: "hulk",
      label: "Hulk",
      shortLabel: "Hulk",
      power: "Súper Fuerza",
      accent: "#16a34a",
      secondary: "#22c55e",
      svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M9 13c0-3 2.5-5 7-5s7 2 7 5v5c0 3.5-3 6-7 6s-7-2.5-7-6v-5z" stroke="#22c55e" stroke-width="2.2" fill="rgba(34,197,94,0.22)"/><path d="M13 13v3M16 12v4M19 13v3" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/></svg>`
    },
    {
      id: "spider",
      label: "Spider-Man",
      shortLabel: "Spider",
      power: "Sentido Arácnido",
      accent: "#e11d48",
      secondary: "#2563eb",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11.5" stroke="#f43f5e" stroke-width="2.2" fill="rgba(225,29,72,0.24)"/><path d="M10.5 14.5l4 2.2-3.5 1.8c-.7-1.2-.8-2.6-.5-4zM21.5 14.5l-4 2.2 3.5 1.8c.7-1.2.8-2.6.5-4z" fill="#ffffff"/><path d="M16 5v22M7 16h18" stroke="#60a5fa" stroke-opacity="0.65" stroke-width="1.2"/></svg>`
    },
    {
      id: "panther",
      label: "Black Panther",
      shortLabel: "Panther",
      power: "Vibranium Élite",
      accent: "#6d28d9",
      secondary: "#a78bfa",
      svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M9 10l4 3h6l4-3v10l-7 6-7-6V10z" stroke="#a78bfa" stroke-width="2" fill="rgba(139,92,246,0.24)"/><path d="M12 16l2.5 1M20 16l-2.5 1" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><path d="M13 21h6" stroke="#c4b5fd" stroke-width="1.6" stroke-linecap="round"/></svg>`
    },
    {
      id: "widow",
      label: "Black Widow",
      shortLabel: "Widow",
      power: "Agente Espía",
      accent: "#be123c",
      secondary: "#fb7185",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#f43f5e" stroke-width="2.2"/><path d="M11 9h10l-4 7 4 7H11l4-7-4-7z" fill="rgba(244,63,94,0.32)" stroke="#fda4af" stroke-width="1.6"/></svg>`
    },
    {
      id: "hawkeye",
      label: "Hawkeye",
      shortLabel: "Hawk",
      power: "Puntería Perfecta",
      accent: "#7c3aed",
      secondary: "#f59e0b",
      svg: `<svg viewBox="0 0 32 32" fill="none"><path d="M9 22C10 12 14 8 22 9" stroke="#c084fc" stroke-width="2.4" stroke-linecap="round"/><path d="M9 22L23 8M18 8h5v5" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: "strange",
      label: "Dr. Strange",
      shortLabel: "Strange",
      power: "Portal Místico",
      accent: "#ea580c",
      secondary: "#f59e0b",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" stroke="#fb923c" stroke-width="2" stroke-dasharray="5 3"/><rect x="10.5" y="10.5" width="11" height="11" stroke="#facc15" stroke-width="1.6" transform="rotate(45 16 16)"/><circle cx="16" cy="16" r="2.6" fill="#38bdf8"/></svg>`
    },
    {
      id: "marvel",
      label: "Cap. Marvel",
      shortLabel: "Marvel",
      power: "Estrella Cósmica",
      accent: "#d97706",
      secondary: "#2563eb",
      svg: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#f59e0b" stroke-width="2.2" fill="rgba(37,99,235,0.25)"/><path d="M16 7.5l2.3 5.7 6.1.5-4.7 4 1.5 6-5.2-3.2-5.2 3.2 1.5-6-4.7-4 6.1-.5z" fill="#facc15"/></svg>`
    }
  ];

  const cfg = window.INVITATION_CONFIG || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let selectedHero = HERO_ROSTER[0];
  let agentName = "";
  let isTransitioning = false;
  let soundEnabled = true;
  let audioCtx = null;

  /* =========================================================
     MOTOR DE AUDIO HEROICO (SIN REFERENCIAS VISIBLES)
     ========================================================= */
  function getAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function createSpaceBus(ctx) {
    const master = ctx.createGain();
    master.gain.value = 0.82;
    master.connect(ctx.destination);

    const delay = ctx.createDelay(0.5);
    delay.delayTime.value = 0.16;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = "lowpass";
    wetFilter.frequency.value = 2100;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.28;

    delay.connect(wetFilter);
    wetFilter.connect(feedback);
    feedback.connect(delay);
    wetFilter.connect(wetGain);
    wetGain.connect(master);

    return { dry: master, wet: delay };
  }

  function playHudTone(freq = 660, duration = 0.08) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playCinematicConfirmSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bus = createSpaceBus(ctx);

    [
      { t: 0.0, f1: 1280, f2: 1680, dur: 0.075 },
      { t: 0.095, f1: 1680, f2: 2240, dur: 0.09 }
    ].forEach((ping) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(ping.f1, now + ping.t);
      osc.frequency.exponentialRampToValueAtTime(ping.f2, now + ping.t + ping.dur);
      g.gain.setValueAtTime(0.001, now + ping.t);
      g.gain.linearRampToValueAtTime(0.14, now + ping.t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + ping.t + ping.dur);
      osc.connect(g);
      g.connect(bus.dry);
      g.connect(bus.wet);
      osc.start(now + ping.t);
      osc.stop(now + ping.t + ping.dur + 0.02);
    });

    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(125, now + 0.16);
    subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.95);
    subGain.gain.setValueAtTime(0.001, now + 0.16);
    subGain.gain.linearRampToValueAtTime(0.38, now + 0.21);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
    subOsc.connect(subGain);
    subGain.connect(bus.dry);
    subOsc.start(now + 0.16);
    subOsc.stop(now + 1.1);

    const sweepOsc = ctx.createOscillator();
    const sweepFilter = ctx.createBiquadFilter();
    const sweepGain = ctx.createGain();
    sweepOsc.type = "sawtooth";
    sweepOsc.frequency.setValueAtTime(110, now + 0.18);
    sweepOsc.frequency.exponentialRampToValueAtTime(520, now + 0.68);
    sweepFilter.type = "lowpass";
    sweepFilter.frequency.setValueAtTime(240, now + 0.18);
    sweepFilter.frequency.exponentialRampToValueAtTime(2600, now + 0.68);
    sweepGain.gain.setValueAtTime(0.001, now + 0.18);
    sweepGain.gain.linearRampToValueAtTime(0.12, now + 0.45);
    sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
    sweepOsc.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(bus.dry);
    sweepGain.connect(bus.wet);
    sweepOsc.start(now + 0.18);
    sweepOsc.stop(now + 0.8);

    const pickupOsc = ctx.createOscillator();
    const pickupFilter = ctx.createBiquadFilter();
    const pickupGain = ctx.createGain();
    pickupOsc.type = "sawtooth";
    pickupOsc.frequency.setValueAtTime(196.0, now + 0.48);
    pickupFilter.type = "lowpass";
    pickupFilter.frequency.setValueAtTime(950, now + 0.48);
    pickupGain.gain.setValueAtTime(0.001, now + 0.48);
    pickupGain.gain.linearRampToValueAtTime(0.12, now + 0.56);
    pickupGain.gain.exponentialRampToValueAtTime(0.01, now + 0.69);
    pickupOsc.connect(pickupFilter);
    pickupFilter.connect(pickupGain);
    pickupGain.connect(bus.dry);
    pickupGain.connect(bus.wet);
    pickupOsc.start(now + 0.48);
    pickupOsc.stop(now + 0.71);

    const chordVoices = [
      { freq: 130.81, gain: 0.16, detune: -5 },
      { freq: 196.0, gain: 0.12, detune: 4 },
      { freq: 261.63, gain: 0.13, detune: -3 },
      { freq: 329.63, gain: 0.11, detune: 5 },
      { freq: 392.0, gain: 0.11, detune: 0 },
      { freq: 523.25, gain: 0.08, detune: 6 }
    ];

    const brassFilter = ctx.createBiquadFilter();
    brassFilter.type = "lowpass";
    brassFilter.Q.value = 1.6;
    brassFilter.frequency.setValueAtTime(320, now + 0.68);
    brassFilter.frequency.exponentialRampToValueAtTime(2700, now + 0.96);
    brassFilter.frequency.exponentialRampToValueAtTime(1150, now + 2.35);
    brassFilter.connect(bus.dry);
    brassFilter.connect(bus.wet);

    chordVoices.forEach((voice) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(voice.freq, now + 0.68);
      osc.detune.value = voice.detune;

      g.gain.setValueAtTime(0.001, now + 0.68);
      g.gain.linearRampToValueAtTime(voice.gain, now + 0.84);
      g.gain.setValueAtTime(voice.gain * 0.82, now + 1.45);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 2.45);

      osc.connect(g);
      g.connect(brassFilter);
      osc.start(now + 0.68);
      osc.stop(now + 2.5);
    });

    [1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
      const t = now + 1.05 + idx * 0.075;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.07, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.65);
      osc.connect(g);
      g.connect(bus.wet);
      g.connect(bus.dry);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  /* =========================================================
     SUPERHÉROES FLOTANTES, SELECTORES Y SINCRONIZACIÓN
     ========================================================= */
  function renderFloatingHeroes() {
    const layer = document.getElementById("floating-heroes");
    if (!layer) return;
    const spots = [
      { heroIdx: 1, top: "14%", left: "5%", dur: "6.4s", delay: "0s" },
      { heroIdx: 4, top: "45%", left: "4%", dur: "7.8s", delay: "1.1s" },
      { heroIdx: 3, top: "74%", left: "6%", dur: "6.8s", delay: "0.5s" },
      { heroIdx: 2, top: "16%", right: "5%", dur: "7.2s", delay: "0.7s" },
      { heroIdx: 5, top: "48%", right: "4%", dur: "8.1s", delay: "1.6s" },
      { heroIdx: 9, top: "76%", right: "6%", dur: "6.6s", delay: "0.9s" }
    ];

    layer.innerHTML = "";
    spots.forEach((spot) => {
      const hero = HERO_ROSTER[spot.heroIdx];
      if (!hero) return;
      const el = document.createElement("div");
      el.className = "floater-badge";
      el.style.top = spot.top;
      if (spot.left) el.style.left = spot.left;
      if (spot.right) el.style.right = spot.right;
      el.style.setProperty("--dur", spot.dur);
      el.style.setProperty("--delay", spot.delay);
      el.style.borderColor = hero.accent;
      el.innerHTML = `${hero.svg}<span>${hero.shortLabel.toUpperCase()}</span>`;
      layer.appendChild(el);
    });
  }

  function computePassCode(nameVal) {
    const seed = (nameVal || selectedHero.id)
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 120);
    return `AVG-1210-${String((seed % 900) + 100)}`;
  }

  function selectHero(hero, sourceEl, cosmic) {
    selectedHero = hero;
    playHudTone(720, 0.06);
    renderHeroSelectors(cosmic);
    syncAllCards();

    const entryCard = document.getElementById("entry-card");
    if (entryCard) {
      entryCard.classList.remove("hero-bounce");
      void entryCard.offsetWidth;
      entryCard.classList.add("hero-bounce");
    }

    if (sourceEl && cosmic) {
      const rect = sourceEl.getBoundingClientRect();
      cosmic.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, hero.accent, 20);
    }
  }

  function renderHeroSelectors(cosmic) {
    const entryPills = document.getElementById("entry-hero-pills");
    if (entryPills) {
      entryPills.innerHTML = "";
      HERO_ROSTER.forEach((hero) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hero-pill-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", hero.id === selectedHero.id ? "true" : "false");
        btn.style.setProperty("--choice-color", hero.accent);
        if (hero.id === selectedHero.id) btn.classList.add("is-selected");
        btn.innerHTML = `${hero.svg}<span>${hero.shortLabel}</span>`;
        btn.addEventListener("click", () => selectHero(hero, btn, cosmic));
        entryPills.appendChild(btn);
      });
    }

    const roster = document.getElementById("hero-roster");
    if (roster) {
      roster.innerHTML = "";
      HERO_ROSTER.forEach((hero) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hero-choice";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", hero.id === selectedHero.id ? "true" : "false");
        btn.style.setProperty("--choice-color", hero.accent);
        if (hero.id === selectedHero.id) btn.classList.add("is-selected");
        btn.innerHTML = `${hero.svg}<span>${hero.label}</span>`;
        btn.addEventListener("click", () => selectHero(hero, btn, cosmic));
        roster.appendChild(btn);
      });
    }

    const squad = document.getElementById("squad-showcase");
    if (squad) {
      squad.innerHTML = "";
      HERO_ROSTER.forEach((hero, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "squad-card";
        if (hero.id === selectedHero.id) card.classList.add("is-active");
        card.style.setProperty("--card-accent", hero.accent);
        card.style.setProperty("--bob-delay", `${(idx % 5) * 0.28}s`);
        card.innerHTML = `
          <span class="squad-emblem">${hero.svg}</span>
          <strong>${hero.label}</strong>
          <small>${hero.power}</small>
        `;
        card.addEventListener("click", () => selectHero(hero, card, cosmic));
        squad.appendChild(card);
      });
    }
  }

  function syncAllCards() {
    const cleanName = (agentName || "").trim();
    const displayName = cleanName ? cleanName.toUpperCase() : "AGENTE INVITADO";
    const code = computePassCode(cleanName);
    const countVal = document.getElementById("guest-count")?.value || "1";

    const entryCard = document.getElementById("entry-card");
    if (entryCard) {
      entryCard.style.setProperty("--hero-accent", selectedHero.accent);
      entryCard.style.setProperty("--hero-secondary", selectedHero.secondary);
    }
    const entryAvatar = document.getElementById("entry-avatar");
    if (entryAvatar) entryAvatar.innerHTML = selectedHero.svg;
    const entryRankEl = document.getElementById("entry-hero-rank");
    if (entryRankEl) entryRankEl.textContent = `${selectedHero.label.toUpperCase()} • ${selectedHero.power.toUpperCase()}`;
    const entryAgentEl = document.getElementById("entry-agent-name");
    if (entryAgentEl) entryAgentEl.textContent = displayName;
    const entryCodeEl = document.getElementById("entry-code");
    if (entryCodeEl) entryCodeEl.textContent = code;

    const hudBadge = document.getElementById("hud-agent-badge");
    if (hudBadge) hudBadge.textContent = displayName;
    const callsignEl = document.getElementById("briefing-agent-callsign");
    if (callsignEl) callsignEl.textContent = displayName;
    const heroPillEl = document.getElementById("briefing-hero-pill");
    if (heroPillEl) heroPillEl.textContent = selectedHero.label.toUpperCase();

    const passEl = document.getElementById("shield-pass");
    if (passEl) {
      passEl.style.setProperty("--hero-accent", selectedHero.accent);
      passEl.style.setProperty("--hero-secondary", selectedHero.secondary);
    }
    const avatarEl = document.getElementById("pass-avatar");
    if (avatarEl) avatarEl.innerHTML = selectedHero.svg;
    const heroNameEl = document.getElementById("pass-hero-name");
    if (heroNameEl) heroNameEl.textContent = `${selectedHero.label.toUpperCase()} • ${selectedHero.power.toUpperCase()}`;
    const guestEl = document.getElementById("pass-guest-name");
    if (guestEl) guestEl.textContent = displayName;
    const guestsCountEl = document.getElementById("pass-guests-count");
    if (guestsCountEl) {
      guestsCountEl.textContent = countVal === "1" ? "1 lugar reservado" : `${countVal} lugares reservados`;
    }
    const codeEl = document.getElementById("pass-code");
    if (codeEl) codeEl.textContent = code;

    const noteVal = (document.getElementById("guest-note")?.value || "").trim();
    const dedEl = document.getElementById("pass-dedication");
    if (dedEl) {
      if (noteVal) {
        dedEl.textContent = `"${noteVal}"`;
        dedEl.hidden = false;
      } else {
        dedEl.textContent = "";
        dedEl.hidden = true;
      }
    }
  }

  /* =========================================================
     HIDRATACIÓN DEL SITIO Y PLAN DE FIESTA
     ========================================================= */
  function hydrateConfig() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (cfg[key]) el.textContent = cfg[key];
    });

    [document.getElementById("btn-maps"), document.getElementById("btn-maps-panel")].forEach((btn) => {
      if (btn && cfg.mapsUrl && cfg.mapsUrl.trim()) {
        btn.href = cfg.mapsUrl.trim();
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
      }
    });

    const mapIframe = document.getElementById("map-embed-frame");
    if (mapIframe && cfg.mapsEmbedUrl && cfg.mapsEmbedUrl.startsWith("https://www.google.com/maps/embed")) {
      mapIframe.src = cfg.mapsEmbedUrl;
    }

    const gcalBtn = document.getElementById("btn-google-cal");
    if (gcalBtn) gcalBtn.href = buildGoogleCalendarUrl();
  }

  function renderItinerary() {
    const list = document.getElementById("timeline-list");
    if (!list) return;
    const items = Array.isArray(cfg.itinerario) ? cfg.itinerario : [];
    list.innerHTML = "";
    items.forEach((step, idx) => {
      const li = document.createElement("li");
      li.className = "timeline-item tilt-3d reveal-3d";
      li.setAttribute("data-tilt", "");
      li.innerHTML = `
        <span class="timeline-time"></span>
        <div class="timeline-content">
          <span class="timeline-obj-label">FASE 0${idx + 1}</span>
          <h3></h3>
          <p></p>
        </div>
        <span class="timeline-badge">LISTO</span>
      `;
      li.querySelector(".timeline-time").textContent = step.hora || "--:--";
      li.querySelector("h3").textContent = step.titulo || "";
      li.querySelector("p").textContent = step.descripcion || "";
      list.appendChild(li);
    });
  }

  function startCountdown() {
    const targetMs = Date.parse(cfg.fechaISO || "2026-12-10T14:00:00-06:00");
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
        if (statusEl) statusEl.textContent = "¡HOY ES LA FIESTA!";
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      daysEl.textContent = pad(Math.floor(totalSec / 86400));
      hoursEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
      minEl.textContent = pad(Math.floor((totalSec % 3600) / 60));
      secEl.textContent = pad(totalSec % 60);
    }

    update();
    window.setInterval(update, 1000);
  }

  /* =========================================================
     PERSPECTIVA 3D Y REVELADO
     ========================================================= */
  function bindTiltEffects() {
    if (reduceMotion) return;
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = "1";

      el.addEventListener("pointermove", (ev) => {
        if (ev.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        const x = (ev.clientX - rect.left) / rect.width;
        const y = (ev.clientY - rect.top) / rect.height;
        const maxDeg = el.classList.contains("entry-pass") ? 9 : 6;
        const ry = (x - 0.5) * maxDeg * 2;
        const rx = (0.5 - y) * maxDeg * 2;

        el.classList.add("is-interacting");
        el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });

      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-interacting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  function revealBriefingSections() {
    const els = document.querySelectorAll(".reveal-3d");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index * 40, 220)}ms`;
      observer.observe(el);
    });
  }

  /* =========================================================
     MOTOR DE PARTÍCULAS Y CHISPAS DE SUPERHÉROES
     ========================================================= */
  function initCosmicEngine() {
    const canvas = document.getElementById("cosmic-bg");
    if (!canvas) return { burst: () => {} };
    const ctx = canvas.getContext("2d");
    if (!ctx) return { burst: () => {} };

    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;

    const dayPalette = [
      "rgba(37, 99, 235, 0.34)",
      "rgba(220, 38, 38, 0.28)",
      "rgba(245, 158, 11, 0.36)",
      "rgba(22, 163, 74, 0.28)",
      "rgba(2, 132, 199, 0.3)"
    ];
    const stars = Array.from({ length: 75 }, (_, idx) => {
      const depth = Math.random() * 0.8 + 0.25;
      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        r: depth * 2.5 + 0.7,
        vy: -(depth * 0.00044 + 0.0001),
        color: dayPalette[idx % dayPalette.length]
      };
    });

    const sparks = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function burst(cx, cy, accentColor, count = 70) {
      if (reduceMotion) return;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.25;
        const speed = Math.random() * 7.5 + 2.4;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: Math.random() * 3.6 + 1.8,
          color: i % 3 === 0 ? "#f59e0b" : i % 3 === 1 ? accentColor : "#2563eb"
        });
      }
    }

    window.addEventListener("pointermove", (ev) => {
      pointerX = (ev.clientX / Math.max(1, width) - 0.5) * 28;
      pointerY = (ev.clientY / Math.max(1, height) - 0.5) * 22;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((p) => {
        if (!reduceMotion) {
          p.y += p.vy;
          if (p.y < -0.02) p.y = 1.02;
        }
        const px = p.x * width - pointerX * p.depth;
        const py = p.y * height - pointerY * p.depth;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= 0.022;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!reduceMotion || sparks.length > 0) {
        window.requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    draw();

    return { burst };
  }

  /* =========================================================
     TRANSICIÓN ENTRADA -> INVITACIÓN DESBLOQUEADA
     ========================================================= */
  function openBriefingImmediate() {
    const gate = document.getElementById("mission-gate");
    const briefing = document.getElementById("mission-briefing");
    const breach = document.getElementById("breach-overlay");
    if (breach) breach.classList.remove("is-active");
    if (gate) gate.hidden = true;
    if (briefing) {
      briefing.hidden = false;
      briefing.classList.add("is-entering");
    }
    document.body.classList.remove("is-locked");
    bindTiltEffects();
    revealBriefingSections();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function returnToEntryGate() {
    const gate = document.getElementById("mission-gate");
    const briefing = document.getElementById("mission-briefing");
    const entryCard = document.getElementById("entry-card");
    const statusEl = document.getElementById("entry-status");
    const shockwave = document.getElementById("gate-shockwave");
    const breachProg = document.getElementById("breach-progress");
    const breachPct = document.getElementById("breach-percent");

    isTransitioning = false;
    if (breachProg) breachProg.style.width = "0%";
    if (breachPct) breachPct.textContent = "0%";
    if (briefing) {
      briefing.hidden = true;
      briefing.classList.remove("is-entering");
    }
    if (gate) {
      gate.hidden = false;
      gate.classList.remove("is-exiting");
    }
    if (entryCard) entryCard.classList.remove("is-confirmed");
    if (shockwave) shockwave.classList.remove("is-firing");
    if (statusEl) {
      statusEl.textContent = "LISTO PARA ENTRAR";
      statusEl.className = "status-pending";
    }
    document.body.classList.add("is-locked");
    window.scrollTo({ top: 0, behavior: "auto" });
    playHudTone(520, 0.08);
  }

  function launchConfirmationSequence(cosmic) {
    if (isTransitioning) return;

    const entryInput = document.getElementById("entry-name-input");
    const inputHint = document.getElementById("entry-input-hint");
    const guestInput = document.getElementById("guest-name");
    const rawName = (entryInput?.value || "").trim();

    if (!rawName) {
      if (entryInput) {
        entryInput.classList.remove("input-shake");
        void entryInput.offsetWidth;
        entryInput.classList.add("input-shake");
        entryInput.focus();
      }
      if (inputHint) inputHint.textContent = "¡Escribe tu nombre primero para activar tu pase!";
      playHudTone(320, 0.09);
      return;
    }

    if (inputHint) inputHint.textContent = "";
    isTransitioning = true;
    agentName = rawName;
    if (guestInput) guestInput.value = agentName;
    syncAllCards();

    soundEnabled = true;
    const soundBtn = document.getElementById("sound-toggle");
    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", "true");
      soundBtn.querySelector(".sound-icon").textContent = "🔊";
    }
    playCinematicConfirmSound();

    const entryCard = document.getElementById("entry-card");
    const statusEl = document.getElementById("entry-status");
    const shockwave = document.getElementById("gate-shockwave");
    const gate = document.getElementById("mission-gate");
    const breach = document.getElementById("breach-overlay");
    const breachEmblem = document.getElementById("breach-emblem");
    const breachTitle = document.getElementById("breach-title");
    const breachSub = document.getElementById("breach-subtitle");
    const breachProg = document.getElementById("breach-progress");
    const breachPct = document.getElementById("breach-percent");

    if (entryCard) {
      entryCard.classList.add("is-confirmed");
      const rect = entryCard.getBoundingClientRect();
      cosmic.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, selectedHero.accent, 75);
    }

    if (shockwave) {
      shockwave.classList.remove("is-firing");
      void shockwave.offsetWidth;
      shockwave.classList.add("is-firing");
    }

    if (statusEl) {
      statusEl.textContent = "CONFIRMADO ✓";
      statusEl.className = "status-ready";
    }

    const displayName = agentName.toUpperCase();
    if (breachEmblem) breachEmblem.innerHTML = selectedHero.svg;
    if (breachTitle) breachTitle.textContent = `¡BIENVENIDO, ${displayName}!`;
    if (breachSub) {
      breachSub.textContent = `Abriendo fiesta sorpresa de ${cfg.protagonista || "Ricardo Anuar"} • ¡Guarda el secreto!`;
    }

    const waitBase = reduceMotion ? 160 : 380;
    window.setTimeout(() => {
      if (breach) breach.classList.add("is-active");

      let pct = 0;
      const stepMs = reduceMotion ? 20 : 25;
      const timer = window.setInterval(() => {
        pct = Math.min(100, pct + (reduceMotion ? 25 : 4));
        if (breachProg) breachProg.style.width = `${pct}%`;
        if (breachPct) breachPct.textContent = `${pct}%`;

        if (pct >= 100) {
          window.clearInterval(timer);
          if (gate) gate.classList.add("is-exiting");
          window.setTimeout(() => {
            openBriefingImmediate();
            isTransitioning = false;
          }, reduceMotion ? 100 : 380);
        }
      }, stepMs);
    }, waitBase);
  }

  /* =========================================================
     CALENDARIO Y DESCARGA DE PASE DE RECUERDO PNG
     ========================================================= */

  function formatUtcCalendarStamp(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function getEventDates() {
    const start = new Date(cfg.fechaISO || "2026-12-10T14:00:00-06:00");
    const validStart = Number.isNaN(start.getTime()) ? new Date("2026-12-10T14:00:00-06:00") : start;
    const end = new Date(validStart.getTime() + 4 * 60 * 60 * 1000);
    return { start: validStart, end };
  }

  function buildGoogleCalendarUrl() {
    const { start, end } = getEventDates();
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `Misión Sorpresa — ${cfg.protagonista || "Ricardo Anuar"}`,
      dates: `${formatUtcCalendarStamp(start)}/${formatUtcCalendarStamp(end)}`,
      details: cfg.subtitulo || "Fiesta sorpresa temática Avengers el 10 de diciembre a las 2:00 PM.",
      location: `${cfg.lugarNombre || ""} ${cfg.direccion || ""}`.trim()
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadIcs() {
    const { start, end } = getEventDates();
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//InvitacionAvengers//10Dic//ES",
      "BEGIN:VEVENT",
      "UID:invitacion-ricardo-anuar-20261210@shield",
      `DTSTAMP:${formatUtcCalendarStamp(new Date())}`,
      `DTSTART:${formatUtcCalendarStamp(start)}`,
      `DTEND:${formatUtcCalendarStamp(end)}`,
      `SUMMARY:Fiesta Sorpresa — ${cfg.protagonista || "Ricardo Anuar"}`,
      `DESCRIPTION:${(cfg.subtitulo || "").replace(/\n/g, " ")}`,
      `LOCATION:${`${cfg.lugarNombre || ""} ${cfg.direccion || ""}`.trim()}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fiesta-sorpresa-10-diciembre.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadPassPng() {
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 560;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 960, 560);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, "#e0ecff");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 960, 560);

    // Barra superior de color del héroe y marco exterior
    ctx.fillStyle = selectedHero.accent;
    ctx.fillRect(24, 24, 912, 12);
    ctx.strokeStyle = selectedHero.accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(24, 24, 912, 512);

    ctx.fillStyle = "#475569";
    ctx.font = "bold 20px Segoe UI, sans-serif";
    ctx.fillText("S.H.I.E.L.D. // PASE DE RECUERDO • FIESTA SORPRESA", 60, 82);

    const code = document.getElementById("pass-code")?.textContent || "AVG-1210";
    ctx.fillStyle = selectedHero.accent;
    ctx.textAlign = "right";
    ctx.fillText(code, 900, 82);

    // Medallón de emblema del héroe
    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(60, 122, 118, 118, 24);
    } else {
      ctx.rect(60, 122, 118, 118);
    }
    ctx.fill();
    ctx.strokeStyle = selectedHero.accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(119, 181, 36, 0, Math.PI * 2);
    ctx.strokeStyle = selectedHero.secondary;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(selectedHero.shortLabel.toUpperCase().slice(0, 6), 119, 189);

    // Datos del invitado y héroe
    ctx.textAlign = "left";
    ctx.fillStyle = selectedHero.accent;
    ctx.font = "bold 22px Segoe UI, sans-serif";
    ctx.fillText(`${selectedHero.label.toUpperCase()} • ${selectedHero.power.toUpperCase()}`, 204, 152);

    const guestName = document.getElementById("pass-guest-name")?.textContent || "AGENTE INVITADO";
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 46px Segoe UI, sans-serif";
    ctx.fillText(guestName.slice(0, 20), 204, 208);

    const countText = document.getElementById("pass-guests-count")?.textContent || "1 lugar";
    ctx.fillStyle = "#334155";
    ctx.font = "22px Segoe UI, sans-serif";
    ctx.fillText(`${countText}  •  JUEVES 10 DE DICIEMBRE, 2026`, 204, 248);

    const noteVal = (document.getElementById("guest-note")?.value || "").trim();
    if (noteVal) {
      ctx.fillStyle = "#f1f5ff";
      ctx.fillRect(60, 274, 840, 56);
      ctx.fillStyle = selectedHero.accent;
      ctx.fillRect(60, 274, 6, 56);
      ctx.fillStyle = "#1e293b";
      ctx.font = "italic 20px Segoe UI, sans-serif";
      ctx.fillText(`"${noteVal.slice(0, 66)}"`, 82, 309);
    }

    ctx.strokeStyle = "rgba(100,116,139,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, 358);
    ctx.lineTo(900, 358);
    ctx.stroke();

    ctx.fillStyle = "#64748b";
    ctx.font = "17px Segoe UI, sans-serif";
    ctx.fillText("SORPRESA PARA", 60, 398);
    ctx.fillText("HORA", 390, 398);
    ctx.fillText("ESTADO", 670, 398);

    ctx.fillStyle = "#2563eb";
    ctx.font = "bold 24px Segoe UI, sans-serif";
    ctx.fillText((cfg.protagonista || "Ricardo Anuar").slice(0, 18), 60, 434);
    ctx.fillStyle = "#0f172a";
    ctx.fillText((cfg.horaCorta || "2:00 PM").slice(0, 18), 390, 434);
    ctx.fillStyle = "#16a34a";
    ctx.fillText("¡LISTO PARA SORPRESA! ✓", 670, 434);

    // Franja inferior de recuerdo sorpresa
    ctx.fillStyle = "#eff6ff";
    ctx.fillRect(60, 464, 840, 44);
    ctx.fillStyle = "#1d4ed8";
    ctx.font = "bold 19px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("★  MUESTRA ESTE PASE DE RECUERDO A RICARDO ANUAR COMO SORPRESA  ★", 480, 493);

    const link = document.createElement("a");
    link.download = `pase-recuerdo-${guestName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  /* =========================================================
     SEGURIDAD: CIERRE AUTOMÁTICO EL 10 DIC A LAS 9:00 PM
     ========================================================= */
  function isMissionExpired() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("simular_expirado") === "1") return true;
    const expireMs = Date.parse(cfg.expiraISO || "2026-12-10T21:00:00-06:00");
    return !Number.isNaN(expireMs) && Date.now() >= expireMs;
  }

  function enforceSecurityExpiration() {
    if (!isMissionExpired()) return false;

    delete cfg.lugarNombre;
    delete cfg.direccion;
    delete cfg.mapsUrl;
    delete cfg.mapsEmbedUrl;
    delete cfg.itinerario;

    const gate = document.getElementById("mission-gate");
    const briefing = document.getElementById("mission-briefing");
    const floaters = document.getElementById("floating-heroes");
    const sealed = document.getElementById("sealed-screen");

    if (gate) {
      gate.hidden = true;
      gate.innerHTML = "";
    }
    if (briefing) {
      briefing.hidden = true;
      briefing.innerHTML = "";
    }
    if (floaters) {
      floaters.innerHTML = "";
    }
    if (sealed) {
      sealed.hidden = false;
    }

    document.body.classList.remove("is-locked");
    document.title = "Archivo Sellado • Operación Finalizada";
    return true;
  }

  /* =========================================================
     EVENTOS E INICIALIZACIÓN
     ========================================================= */
  function wireEvents(cosmic) {
    const entryNameInput = document.getElementById("entry-name-input");
    const guestNameInput = document.getElementById("guest-name");
    const inputHint = document.getElementById("entry-input-hint");

    entryNameInput?.addEventListener("input", () => {
      agentName = entryNameInput.value;
      if (guestNameInput) guestNameInput.value = agentName;
      if (inputHint && agentName.trim()) inputHint.textContent = "";
      syncAllCards();
    });

    entryNameInput?.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        launchConfirmationSequence(cosmic);
      }
    });

    guestNameInput?.addEventListener("input", () => {
      agentName = guestNameInput.value;
      if (entryNameInput) entryNameInput.value = agentName;
      syncAllCards();
    });

    document.getElementById("guest-count")?.addEventListener("change", syncAllCards);
    document.getElementById("guest-note")?.addEventListener("input", syncAllCards);

    document.getElementById("btn-confirm-mission")?.addEventListener("click", () => {
      launchConfirmationSequence(cosmic);
    });

    document.getElementById("btn-replay-gate")?.addEventListener("click", returnToEntryGate);

    const soundBtn = document.getElementById("sound-toggle");
    soundBtn?.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.setAttribute("aria-pressed", String(soundEnabled));
      soundBtn.querySelector(".sound-icon").textContent = soundEnabled ? "🔊" : "🔇";
      if (soundEnabled) playHudTone(760, 0.1);
    });

    const reactorBtn = document.getElementById("reactor-trigger");
    reactorBtn?.addEventListener("click", () => {
      reactorBtn.classList.add("overdrive");
      playHudTone(520, 0.15);
      const rect = reactorBtn.getBoundingClientRect();
      cosmic.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, selectedHero.accent, 65);
      window.setTimeout(() => reactorBtn.classList.remove("overdrive"), 700);
    });

    document.getElementById("btn-download-ics")?.addEventListener("click", downloadIcs);
    const feedback = document.getElementById("rsvp-feedback");
    document.getElementById("rsvp-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("guest-name");
      if (!nameInput.value.trim()) {
        nameInput.focus();
        if (feedback) feedback.textContent = "Escribe tu nombre para generar tu pase de recuerdo.";
        return;
      }

      playHudTone(780, 0.12);
      const statusEl = document.getElementById("pass-status");
      if (statusEl) statusEl.textContent = "RECUERDO LISTO ✓";

      downloadPassPng();
      const passCard = document.getElementById("shield-pass");
      if (passCard) {
        const rect = passCard.getBoundingClientRect();
        cosmic.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, selectedHero.accent, 45);
      }
      if (feedback) {
        feedback.textContent = "¡Pase de recuerdo PNG descargado! Muéstraselo a Ricardo Anuar en la fiesta sorpresa.";
      }
    });
  }

  const cosmic = initCosmicEngine();

  if (!enforceSecurityExpiration()) {
    const startUnlocked = new URLSearchParams(window.location.search).get("unlocked") === "1";
    renderFloatingHeroes();
    hydrateConfig();
    renderItinerary();
    renderHeroSelectors(cosmic);
    syncAllCards();
    startCountdown();
    bindTiltEffects();
    wireEvents(cosmic);

    if (startUnlocked) {
      openBriefingImmediate();
    }

    window.setInterval(enforceSecurityExpiration, 10000);
  }
})();
