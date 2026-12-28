export class SolarUI {
  constructor(bodies, callbacks) {
    this.bodies = bodies;
    this.callbacks = callbacks;

    this.dock = document.getElementById('body-dock');
    this.bottomDock = document.getElementById('bottom-dock');
    this.labelsLayer = document.getElementById('labels-layer');
    this.panel = document.getElementById('info-panel');
    this.loading = document.getElementById('loading-overlay');
    this.loadingStatus = document.getElementById('loading-status');
    this.moonLinkBtn = document.getElementById('btn-moon-link');
    this.tourBtn = document.getElementById('btn-auto-tour');
    this.tourLabel = document.getElementById('tour-label');
    this.viewBtn = document.getElementById('btn-view-mode');
    this.viewLabel = document.getElementById('view-label');
    this.scaleBtn = document.getElementById('btn-scale-mode');
    this.scaleLabel = document.getElementById('scale-label');
    this.speedLabel = document.getElementById('speed-label');

    this.labelEls = new Map();
    this.activeMoonTarget = null;
    this.isPanelOpen = false;

    this.buildDock();
    this.buildLabels();
    this.bindControls();
  }

  buildDock() {
    this.dock.innerHTML = this.bodies
      .map(
        (b) => `
        <button type="button" class="dock-btn" data-id="${b.id}">
          <span class="swatch" style="background:${b.color}"></span>
          <span>${b.name}</span>
        </button>`
      )
      .join('');
    this.dock.querySelectorAll('[data-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onStopTour?.();
        this.callbacks.onSelect(btn.dataset.id);
      });
    });
  }

  buildLabels() {
    this.labelsLayer.innerHTML = '';
    this.labelEls.clear();
    for (const b of this.bodies) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'body-label';
      el.textContent = b.name;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.callbacks.onStopTour?.();
        this.callbacks.onSelect(b.id);
      });
      this.labelsLayer.appendChild(el);
      this.labelEls.set(b.id, el);
    }
  }

  getPanelWidth() {
    if (!this.isPanelOpen || window.innerWidth <= 900) return 0;
    return this.panel.getBoundingClientRect().width + 32;
  }

  setTourState(active) {
    this.tourBtn?.classList.toggle('tour-running', active);
    if (this.tourLabel) this.tourLabel.textContent = active ? 'Stop Tour' : 'Auto-Tour';
  }

  setViewLabel(isTopDown) {
    this.viewBtn?.classList.toggle('active', isTopDown);
    if (this.viewLabel) this.viewLabel.textContent = isTopDown ? 'Top-Down' : '3D View';
  }

  setScaleLabel(isTrueSize) {
    this.scaleBtn?.classList.toggle('active', isTrueSize);
    if (this.scaleLabel) this.scaleLabel.textContent = isTrueSize ? 'True Size' : 'Visual';
  }

  bindControls() {
    document.getElementById('btn-close-panel')?.addEventListener('click', () => {
      this.callbacks.onStopTour?.();
      this.callbacks.onReset();
    });
    document.getElementById('btn-back-system')?.addEventListener('click', () => {
      this.callbacks.onStopTour?.();
      this.callbacks.onReset();
    });
    document.getElementById('btn-reset-cam')?.addEventListener('click', () => {
      this.callbacks.onStopTour?.();
      this.callbacks.onReset();
    });
    document.getElementById('btn-prev-body')?.addEventListener('click', () => {
      this.callbacks.onStopTour?.();
      this.callbacks.onCycle(-1);
    });
    document.getElementById('btn-next-body')?.addEventListener('click', () => {
      this.callbacks.onStopTour?.();
      this.callbacks.onCycle(1);
    });

    this.moonLinkBtn?.addEventListener('click', () => {
      if (this.activeMoonTarget) {
        this.callbacks.onStopTour?.();
        this.callbacks.onSelect(this.activeMoonTarget);
      }
    });

    const playBtn = document.getElementById('btn-play-pause');
    playBtn?.addEventListener('click', () => {
      const playing = this.callbacks.onTogglePlay();
      document.getElementById('icon-pause')?.classList.toggle('hidden', !playing);
      document.getElementById('icon-play')?.classList.toggle('hidden', playing);
      const lbl = document.getElementById('play-label');
      if (lbl) lbl.textContent = playing ? 'Pause' : 'Play';
      playBtn.classList.toggle('active', playing);
    });

    document.getElementById('btn-speed')?.addEventListener('click', () => {
      const spd = this.callbacks.onCycleSpeed();
      if (this.speedLabel) this.speedLabel.textContent = `${spd}×`;
    });

    const orbBtn = document.getElementById('btn-toggle-orbits');
    orbBtn?.addEventListener('click', () => {
      this.callbacks.onToggleOrbits(orbBtn.classList.toggle('active'));
    });

    const lblBtn = document.getElementById('btn-toggle-labels');
    lblBtn?.addEventListener('click', () => {
      const active = lblBtn.classList.toggle('active');
      this.labelsLayer.style.display = active ? 'block' : 'none';
      this.callbacks.onToggleLabels(active);
    });

    this.viewBtn?.addEventListener('click', () => {
      this.callbacks.onStopTour?.();
      this.callbacks.onToggleViewMode();
    });

    this.scaleBtn?.addEventListener('click', () => {
      this.callbacks.onToggleScaleMode();
    });

    this.tourBtn?.addEventListener('click', () => {
      this.callbacks.onToggleTour();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        playBtn?.click();
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 'r') {
        this.callbacks.onStopTour?.();
        this.callbacks.onReset();
      } else if (e.key === 'ArrowRight') {
        this.callbacks.onStopTour?.();
        this.callbacks.onCycle(1);
      } else if (e.key === 'ArrowLeft') {
        this.callbacks.onStopTour?.();
        this.callbacks.onCycle(-1);
      } else if (e.key.toLowerCase() === 'o') {
        orbBtn?.click();
      } else if (e.key.toLowerCase() === 'l') {
        lblBtn?.click();
      }
    });
  }

  setLoadingStatus(msg) {
    if (this.loadingStatus) this.loadingStatus.textContent = msg;
  }

  hideLoading() {
    this.loading?.classList.add('done');
  }

  showBodyPanel(body) {
    this.isPanelOpen = true;
    document.body.classList.add('panel-open');

    document.getElementById('panel-class').textContent = body.classification;
    document.getElementById('panel-title').textContent = body.name;
    document.getElementById('panel-tagline').textContent = body.tagline;
    document.getElementById('panel-overview').textContent = body.overview;

    document.getElementById('panel-specs').innerHTML = body.specs
      .map(([k, v]) => `<div class="spec-card"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');

    document.getElementById('panel-atmo').innerHTML = body.atmosphere
      .map(
        (a) => `
        <div>
          <div class="atmo-top"><span>${a.gas}</span><strong>${a.pct}%</strong></div>
          <div class="atmo-bar"><div class="atmo-fill" style="width:${Math.max(2, a.pct)}%"></div></div>
        </div>`
      )
      .join('');

    document.getElementById('panel-missions').innerHTML = body.missions
      .map((m) => `<span class="mission-chip">${m}</span>`)
      .join('');

    if (body.moonLinkId) {
      this.activeMoonTarget = body.moonLinkId;
      this.moonLinkBtn.textContent = body.moonLinkLabel || `Inspect ${body.moonLinkId} →`;
      this.moonLinkBtn.classList.remove('hidden');
    } else {
      this.activeMoonTarget = null;
      this.moonLinkBtn.classList.add('hidden');
    }

    const scrollEl = this.panel.querySelector('.panel-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;

    this.panel.classList.add('open');
    this.panel.setAttribute('aria-hidden', 'false');

    this.dock.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.id === body.id);
    });
    for (const [id, el] of this.labelEls.entries()) {
      el.classList.toggle('selected', id === body.id);
    }
  }

  hideBodyPanel() {
    this.isPanelOpen = false;
    document.body.classList.remove('panel-open');
    this.panel.classList.remove('open');
    this.panel.setAttribute('aria-hidden', 'true');
    this.dock.querySelectorAll('.dock-btn').forEach((btn) => btn.classList.remove('active'));
    for (const el of this.labelEls.values()) el.classList.remove('selected');
  }
}
