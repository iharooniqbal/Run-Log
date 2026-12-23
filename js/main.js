document.addEventListener('DOMContentLoaded', () => {
  RL.router.register('dashboard', el => RL.modules.dashboard.render(el));
  RL.router.register('items', el => RL.modules.items.render(el));
  RL.router.register('logs', el => RL.modules.logs.render(el));
  RL.router.register('settings', el => RL.modules.settings.render(el));
  RL.app.init();
});
