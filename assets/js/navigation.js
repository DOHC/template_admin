// Replace this adapter when integrating a project-specific router.
window.AdminNavigation = {
  go(page) { return window.navigate(page); },
  setWorkspace(name) { return window.App.selectWorkspace(name).catch(reportNavigationError); }
};
