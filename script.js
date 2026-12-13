(() => {
  const stops = [...document.querySelectorAll('.destination')];
  const total = stops.length;
  const key = 'sasanka-field-notes-v1';
  let state = { visited: [], bonus: false, light: false };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch (_) {}
  const xp = () => state.visited.length * 100 + (state.bonus ? 50 : 0);
  function save() { try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) {} }
  function refresh() {
    const points = xp();
    const level = Math.min(9, 1 + Math.floor(points / 250));
    document.querySelector('#level').textContent = String(level).padStart(2, '0');
    document.querySelector('#xpText').textContent = `${points} XP`;
    document.querySelector('#xpMini').style.width = `${Math.min(100, (points % 250) / 250 * 100)}%`;
    document.querySelector('#progressLabel').textContent = `${state.visited.length} / ${total}`;
    document.querySelector('#progressBar').style.width = `${state.visited.length / total * 100}%`;
    stops.forEach(button => {
      const visited = state.visited.includes(button.dataset.stop);
      button.classList.toggle('visited', visited);
      button.setAttribute('aria-expanded', String(button.classList.contains('open')));
    });
    document.body.classList.toggle('light', state.light);
  }
  let toastTimer;
  function toast(message) {
    const el = document.querySelector('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  stops.forEach(button => button.addEventListener('click', () => {
    const wasOpen = button.classList.contains('open');
    stops.forEach(item => { item.classList.remove('open'); item.setAttribute('aria-expanded', 'false'); });
    if (!wasOpen) {
      button.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      if (!state.visited.includes(button.dataset.stop)) {
        state.visited.push(button.dataset.stop);
        save(); refresh(); toast('FIELD NOTE UNLOCKED  +100 XP');
      }
    }
  }));
  document.querySelector('#secretCard').addEventListener('click', () => {
    if (state.bonus) { toast('SIGNAL FOUND. STAY CURIOUS ✳'); return; }
    state.bonus = true; save(); refresh(); toast('HIDDEN SIGNAL FOUND  +50 XP ✳');
    document.querySelector('#secretCard').classList.add('found');
  });
  document.querySelector('#themeToggle').addEventListener('click', () => { state.light = !state.light; save(); refresh(); });
  refresh();
})();
