(() => {
  let rafId = null;

  function initSpotlightCards() {
    const cards = document.querySelectorAll(".ed-bento-card, .ed-hero");
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initSignalLab() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    const canvas = document.getElementById("ed-signal-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tabs = document.querySelectorAll(".ed-lab-tab");
    const stat1 = document.getElementById("ed-stat-1");
    const stat2 = document.getElementById("ed-stat-2");
    const stat3 = document.getElementById("ed-stat-3");
    const headerTitle = document.getElementById("ed-lab-title");

    let mode = "analog";
    let t = 0;

    const modeMeta = {
      analog: {
        title: "OSCILLOSCOPE // CH1-CH2 ANALOG",
        s1: ["CH1 AM", "3.30 Vpp"],
        s2: ["FREQ", "10.0 kHz"],
        s3: ["PHASE", "+45.0°"],
      },
      digital: {
        title: "LOGIC ANALYZER // SPI · PWM BUS",
        s1: ["SCLK", "18.0 MHz"],
        s2: ["MOSI", "0xA5 0x3C"],
        s3: ["DUTY", "62.5%"],
      },
      spectrum: {
        title: "FFT ANALYZER // SIGNALS & SYSTEMS",
        s1: ["SPAN", "0 - 50 kHz"],
        s2: ["PEAK f0", "12.4 kHz"],
        s3: ["SNR", "74.2 dB"],
      },
    };

    function applyMeta(m) {
      const info = modeMeta[m];
      if (!info) return;
      if (headerTitle) headerTitle.textContent = info.title;
      if (stat1) stat1.innerHTML = `<span>${info.s1[0]}</span><b>${info.s1[1]}</b>`;
      if (stat2) stat2.innerHTML = `<span>${info.s2[0]}</span><b>${info.s2[1]}</b>`;
      if (stat3) stat3.innerHTML = `<span>${info.s3[0]}</span><b>${info.s3[1]}</b>`;
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode || "analog";
        tabs.forEach((b) => b.classList.toggle("is-active", b === btn));
        applyMeta(mode);
      });
    });
    applyMeta(mode);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const peaks = new Array(28).fill(0);

    function drawGrid(w, h) {
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.11)";
      ctx.lineWidth = 1;
      const cols = 8;
      const rows = 4;
      for (let i = 1; i < cols; i++) {
        const x = (w / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j++) {
        const y = (h / rows) * j;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawAnalog(w, h) {
      const mid = h * 0.5;
      // CH1: Rose-Violet Amplitude Modulated Signal
      ctx.save();
      const grad1 = ctx.createLinearGradient(0, 0, w, 0);
      grad1.addColorStop(0, "#f43f5e");
      grad1.addColorStop(0.5, "#ec4899");
      grad1.addColorStop(1, "#a855f7");
      ctx.strokeStyle = grad1;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = "rgba(244, 63, 94, 0.65)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w;
        const env = 0.55 + 0.45 * Math.sin(nx * Math.PI * 2.2 - t * 1.1);
        const y = mid - Math.sin(nx * Math.PI * 12 - t * 3.4) * (h * 0.34) * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // CH2: Cyan-Emerald Harmonic Wave
      ctx.save();
      const grad2 = ctx.createLinearGradient(0, 0, w, 0);
      grad2.addColorStop(0, "#06b6d4");
      grad2.addColorStop(0.5, "#38bdf8");
      grad2.addColorStop(1, "#10b981");
      ctx.strokeStyle = grad2;
      ctx.lineWidth = 2;
      ctx.shadowColor = "rgba(6, 182, 212, 0.6)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w;
        const y =
          mid +
          Math.sin(nx * Math.PI * 5.5 - t * 2.2 + 0.9) * (h * 0.24) +
          Math.cos(nx * Math.PI * 11 - t * 2.2) * (h * 0.06);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Labels
      ctx.fillStyle = "#fb7185";
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText("CH1: AM CARRIER", 10, 16);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("CH2: FILTERED OUT", 10, h - 10);
    }

    function drawDigital(w, h) {
      const channels = [
        { name: "SCLK", color: "#38bdf8", bits: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0] },
        { name: "MOSI", color: "#34d399", bits: [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1] },
        { name: "PWM ", color: "#fbbf24", bits: [1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1] },
        { name: "IRQ ", color: "#c084fc", bits: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0] },
      ];
      const rowH = h / channels.length;
      const stepW = w / 12;
      const shift = (t * 28) % stepW;
      const bitOffset = Math.floor((t * 28) / stepW);

      channels.forEach((ch, idx) => {
        const baseY = rowH * idx + rowH * 0.76;
        const highY = rowH * idx + rowH * 0.28;

        ctx.save();
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 2;
        ctx.shadowColor = ch.color;
        ctx.shadowBlur = 7;
        ctx.beginPath();

        let prevY = null;
        for (let i = -1; i <= 14; i++) {
          const bit = ch.bits[(i + bitOffset + 1600) % ch.bits.length];
          const x = i * stepW - shift;
          const y = bit ? highY : baseY;
          if (prevY === null) {
            ctx.moveTo(x, y);
          } else {
            if (prevY !== y) ctx.lineTo(x, prevY);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(x + stepW, y);
          prevY = y;
        }
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = "rgba(7, 11, 22, 0.78)";
        ctx.fillRect(4, rowH * idx + 4, 42, 14);
        ctx.fillStyle = ch.color;
        ctx.font = "600 10px 'JetBrains Mono', monospace";
        ctx.fillText(ch.name, 8, rowH * idx + 14);
      });
    }

    function drawSpectrum(w, h) {
      const bars = peaks.length;
      const padX = 14;
      const usableW = w - padX * 2;
      const gap = 4;
      const barW = Math.max(3, (usableW - gap * (bars - 1)) / bars);

      for (let i = 0; i < bars; i++) {
        const norm = i / (bars - 1);
        const bell1 = Math.exp(-Math.pow((norm - 0.24) / 0.11, 2)) * 0.72;
        const bell2 = Math.exp(-Math.pow((norm - 0.56) / 0.14, 2)) * 0.58;
        const bell3 = Math.exp(-Math.pow((norm - 0.82) / 0.09, 2)) * 0.42;
        const ripple =
          0.14 +
          0.12 * Math.sin(t * 3.1 + i * 0.55) +
          0.08 * Math.cos(t * 2.1 - i * 0.9);
        const level = Math.max(0.08, Math.min(0.92, bell1 + bell2 + bell3 + ripple * 0.45));
        const barH = level * (h - 26);

        if (barH > peaks[i]) peaks[i] = barH;
        else peaks[i] = Math.max(barH, peaks[i] - 0.45);

        const x = padX + i * (barW + gap);
        const y = h - 12 - barH;

        const hue = 270 - norm * 225; // Violet -> Cyan -> Emerald -> Amber -> Rose
        const barGrad = ctx.createLinearGradient(x, y, x, h - 12);
        barGrad.addColorStop(0, `hsl(${hue}, 92%, 62%)`);
        barGrad.addColorStop(1, `hsla(${hue}, 90%, 45%, 0.18)`);

        ctx.fillStyle = barGrad;
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, [3, 3, 0, 0]);
        ctx.fill();

        // Peak hold dot
        ctx.fillStyle = `hsl(${hue}, 100%, 75%)`;
        ctx.fillRect(x, h - 12 - peaks[i] - 3, barW, 2);
      }

      ctx.fillStyle = "#c084fc";
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText("|H(jω)| MAGNITUDE SPECTRUM", 12, 16);
    }

    function frame() {
      if (!document.body.contains(canvas)) {
        rafId = null;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        drawGrid(w, h);
        if (mode === "analog") drawAnalog(w, h);
        else if (mode === "digital") drawDigital(w, h);
        else drawSpectrum(w, h);
      }
      t += 0.028;
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  function boot() {
    initSpotlightCards();
    initSignalLab();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(() => boot());
  } else {
    document.addEventListener("DOMContentLoaded", boot);
  }
})();
