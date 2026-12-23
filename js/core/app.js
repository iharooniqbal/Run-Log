const RL = window.RL || {};
RL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    RL.router.init();
  },
  applyTheme() {
    let t = RL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = RL.storage.getSettings(); s.theme = theme; RL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    RL.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo data for RunLog' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    RL.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    RL.utils.toast('Sample data loaded', 'success');
    RL.router.navigate('dashboard');
  }
};
window.RL = RL;
