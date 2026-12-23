/* Shared shell, project branding and navigation. No framework or build step required. */
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Private browsing can disable storage. */ } }
};
const pageDefinitions = {
  dashboard: { file: "dashboard", label: "Главная" },
  analytics: { file: "analytics", label: "Дашборды" },
  lists: { file: "lists", label: "Списки" },
  edit: { file: "form-edit", label: "Редактирование" },
  create: { file: "create", label: "Создание" },
  settings: { file: "settings", label: "Настройки" },
  profile: { file: "profile", label: "Мой профиль" },
  icons: { file: "icons", label: "Иконки интерфейса" },
  backup: { file: "backup", label: "Резервное копирование" },
  updates: { file: "updates", label: "Обновления" },
  logs: { file: "logs", label: "Журнал событий" }
};
const navigationGroups = {
  work: { label: "РАБОЧАЯ ЗОНА", start: "dashboard", items: [
    { page: "dashboard", label: "Обзор", icon: "home" },
    { page: "analytics", label: "Дашборды", icon: "dashboard" },
    { page: "lists", label: "Списки", icon: "list" }
  ] },
  settings: { label: "НАСТРОЙКИ", start: "settings", items: [
    { page: "settings", label: "Общие настройки", icon: "settings" },
    { page: "profile", label: "Мой профиль", icon: "user" }
  ] },
  tools: { label: "ИНСТРУМЕНТЫ", start: "backup", items: [
    { page: "backup", label: "Резервное копирование", icon: "backup" },
    { page: "updates", label: "Обновления", icon: "refresh" },
    { page: "logs", label: "Журнал событий", icon: "activity" }
  ] },
  demo: { label: "ДЕМОНСТРАЦИЯ", start: "dashboard", items: [
    { page: "dashboard", label: "Главная", icon: "home" },
    { page: "analytics", label: "Дашборды", icon: "dashboard" },
    { page: "lists", label: "Списки", icon: "list" },
    { id: "forms", label: "Формы", icon: "edit", children: [
      { page: "edit", label: "Редактирование", icon: "edit" },
      { page: "create", label: "Создание записи", icon: "plus" }
    ] },
    { page: "icons", label: "Набор иконок", icon: "demo" },
    { href: "login.html", label: "Страница входа", icon: "logout" }
  ] }
};
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function icon(name, className = "") {
  return `<svg class="icon ${className}" aria-hidden="true"><use href="assets/icons/admin.svg#${name}"></use></svg>`;
}
async function readResource(path, asJSON = false) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to load ${path}: ${response.status}`);
  return asJSON ? response.json() : response.text();
}
function textOnColor(hex) {
  const rgb = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!rgb) return "#fff";
  const values = rgb[1].match(/../g).map(x => parseInt(x, 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  return values[0] * .2126 + values[1] * .7152 + values[2] * .0722 > .179 ? "#071321" : "#fff";
}
const App = {
  registry: null,
  project: null,
  page: "dashboard",
  workspace: "work",
  theme: storage.get("apak-theme") === "light" ? "light" : "dark",
  lastPages: {},
  expandedGroups: new Set(),
  pageRequest: 0,
  projectRequest: 0,
  routeLocation: "",
  menuOpen: false,
  async init() {
    this.registry = await readResource("projects/registry.json", true);
    const requestedProject = new URLSearchParams(location.search).get("project") || storage.get("apak-project");
    await this.setProject(requestedProject || this.registry.defaultProject, false);
    await this.loadShell();
    this.bindGlobal();
    const route = this.readRoute();
    await this.renderPage(route.page, { workspace: route.workspace, history: false, focus: false });
    this.syncLocation(true);
  },
  async loadShell() {
    const [sidebar, rail, header, user] = await Promise.all(
      ["sidebar", "rail", "header", "user-menu"].map(name => readResource(`components/${name}.html`))
    );
    document.getElementById("sidebar").innerHTML = sidebar;
    document.getElementById("workspace-rail").innerHTML = rail;
    document.getElementById("topbar").innerHTML = header;
    document.getElementById("sidebar-user").innerHTML = user;
    this.applyProjectBrand();
    this.renderProjectPicker();
    this.renderNav();
    this.applyTheme();
  },
  async setProject(id, notify = true) {
    const request = ++this.projectRequest;
    const entry = this.registry.projects.find(project => project.id === id)
      || this.registry.projects.find(project => project.id === this.registry.defaultProject)
      || this.registry.projects[0];
    const project = await readResource(`projects/${entry.id}/${entry.config || "project.json"}`, true);
    if (request !== this.projectRequest) return;
    this.project = project;
    storage.set("apak-project", entry.id);
    this.applyProjectBrand();
    this.applyTheme();
    this.renderProjectPicker();
    this.updateBreadcrumbs();
    const projectName = document.getElementById("settings-project-name");
    if (projectName) projectName.value = project.name;
    const loginLink = document.querySelector('[data-login-link]');
    if (loginLink) loginLink.href = `login.html?project=${encodeURIComponent(project.id)}`;
    if (notify) {
      this.syncLocation(true);
      toast(`Проект переключён: ${entry.name}`);
    }
  },
  applyProjectBrand() {
    if (!this.project) return;
    const logo = document.getElementById("sidebar-logo");
    const brand = document.getElementById("sidebar-brand");
    const link = document.getElementById("brand-link");
    if (logo) {
      logo.src = `projects/${this.project.id}/${this.project.logo}`;
      logo.alt = this.project.name;
    }
    if (brand) brand.textContent = this.project.name;
    if (link) {
      link.dataset.logoLayout = this.project.logoLayout || "symbol";
      link.setAttribute("aria-label", `${this.project.name} — на главную`);
    }
    window.setProjectFavicon?.(this.project.id, this.registry.defaultProject);
  },
  renderProjectPicker() {
    const select = document.getElementById("project-select");
    if (!select) return;
    select.replaceChildren(...this.registry.projects.map(project => {
      const option = new Option(project.name, project.id);
      option.selected = project.id === this.project.id;
      return option;
    }));
    select.onchange = async () => {
      select.setAttribute("aria-busy", "true");
      try { await this.setProject(select.value); }
      catch (error) { console.error(error); select.value = this.project.id; toast("Не удалось загрузить проект. Попробуйте ещё раз."); }
      finally { select.removeAttribute("aria-busy"); }
    };
  },
  applyTheme() {
    const root = document.documentElement;
    const colors = this.project?.theme?.colors || {};
    const light = this.theme === "light";
    const primary = colors.primary || "#1688d4";
    root.dataset.theme = this.theme;
    root.style.setProperty("--brand-primary", primary);
    root.style.setProperty("--brand-accent", light ? (colors.lightAccent || `color-mix(in srgb, ${primary} 60%, #102035)`) : (colors.accent || primary));
    const soft = colors.primarySoft && colors.primarySoft.toLowerCase() !== primary.toLowerCase()
      ? colors.primarySoft : `color-mix(in srgb, ${primary} 20%, ${colors.sidebar || "#101b2c"})`;
    root.style.setProperty("--brand-soft", light ? `color-mix(in srgb, ${primary} 11%, #fff)` : soft);
    root.style.setProperty("--on-brand", textOnColor(primary));
    for (const [css, key] of Object.entries({ "--bg": "background", "--surface": "surface", "--surface-2": "surface2", "--surface-3": "surface3", "--sidebar-bg": "sidebar", "--sidebar-panel": "sidebarPanel" })) {
      if (!light && colors[key]) root.style.setProperty(css, colors[key]);
      else root.style.removeProperty(css);
    }
    for (const key of ["success", "warning", "danger"]) {
      if (colors[key]) root.style.setProperty(`--${key}`, colors[key]);
      else root.style.removeProperty(`--${key}`);
    }
    document.querySelectorAll("[data-theme-choice]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === this.theme)));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f3f6f7" : (colors.background || "#101918"));
    storage.set("apak-theme", this.theme);
  },
  toggleTheme() { this.theme = this.theme === "dark" ? "light" : "dark"; this.applyTheme(); },
  renderNav() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const group = navigationGroups[this.workspace];
    const renderItem = item => {
      if (item.children) {
        const active = item.children.some(child => child.page === this.page);
        const key = `${this.workspace}/${item.id}`;
        const open = active || this.expandedGroups.has(key);
        return `<details class="nav-folder ${active ? "has-active" : ""}" data-nav-group="${key}" ${open ? "open" : ""}><summary>${icon(item.icon)}<span class="nav-label">${item.label}</span>${icon("chevron-right", "nav-chevron")}</summary><div class="nav-children">${item.children.map(renderItem).join("")}</div></details>`;
      }
      const active = item.page === this.page;
      const href = item.href ? `${item.href}?project=${encodeURIComponent(this.project.id)}` : `#${this.workspace}/${item.page}`;
      return `<a class="nav-link ${active ? "active" : ""}" href="${href}" ${item.page ? `data-page="${item.page}"` : "data-login-link"} ${active ? 'aria-current="page"' : ""} title="${escapeHTML(item.label)}">${icon(item.icon)}<span class="nav-label">${escapeHTML(item.label)}</span></a>`;
    };
    nav.innerHTML = `<div class="nav-caption">${group.label}</div>${group.items.map(renderItem).join("")}`;
    nav.querySelectorAll("details").forEach(folder => folder.addEventListener("toggle", () => {
      if (folder.open) this.expandedGroups.add(folder.dataset.navGroup);
      else this.expandedGroups.delete(folder.dataset.navGroup);
    }));
    document.querySelectorAll("[data-workspace]").forEach(button => {
      const active = button.dataset.workspace === this.workspace;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const profileLink = document.querySelector(".profile-link");
    if (this.page === "profile") profileLink?.setAttribute("aria-current", "page");
    else profileLink?.removeAttribute("aria-current");
  },
  readRoute() {
    const [workspace, page] = location.hash.slice(1).split("/");
    return { workspace: Object.hasOwn(navigationGroups, workspace) ? workspace : "work", page: Object.hasOwn(pageDefinitions, page) ? page : "dashboard" };
  },
  syncLocation(replace = false) {
    const url = new URL(location.href);
    url.searchParams.set("project", this.project.id);
    url.hash = `${this.workspace}/${this.page}`;
    if (url.href !== location.href) history[replace ? "replaceState" : "pushState"]({}, "", url);
    this.routeLocation = location.href;
  },
  async restoreLocation() {
    const target = location.href;
    if (this.routeLocation === target) return;
    this.routeLocation = target;
    const project = new URL(target).searchParams.get("project") || this.registry.defaultProject;
    if (project !== this.project.id) await this.setProject(project, false);
    if (location.href !== target) return;
    const route = this.readRoute();
    await this.renderPage(route.page, { workspace: route.workspace, history: false });
    if (location.href === target) this.syncLocation(true);
  },
  updateBreadcrumbs() {
    const breadcrumbs = document.getElementById("breadcrumbs");
    const label = pageDefinitions[this.page].label;
    if (breadcrumbs) breadcrumbs.innerHTML = `<ol><li><a href="#work/dashboard" data-page="dashboard" data-target-workspace="work">${escapeHTML(this.project.name)}</a></li><li>${icon("chevron-right")}<span aria-current="page">${escapeHTML(label)}</span></li></ol>`;
    document.title = `${label} — ${this.project?.name || "Apak Admin"}`;
  },
  async renderPage(id, options = {}) {
    const page = Object.hasOwn(pageDefinitions, id) ? id : "dashboard";
    const workspace = Object.hasOwn(navigationGroups, options.workspace) ? options.workspace : this.workspace;
    const request = ++this.pageRequest;
    const content = document.getElementById("page-content");
    content.setAttribute("aria-busy", "true");
    try {
      const html = await readResource(`pages/${pageDefinitions[page].file}.html`);
      if (request !== this.pageRequest) return;
      this.page = page;
      this.workspace = workspace;
      this.lastPages[workspace] = page;
      content.innerHTML = html;
      this.renderNav();
      this.updateBreadcrumbs();
      this.setNotifications(false);
      if (options.history !== false) this.syncLocation();
      if (options.closeMenu !== false) this.setMobileMenu(false, false);
      window.bindDemoPage?.();
      window.scrollTo({ top: 0, behavior: "instant" });
      if (options.focus !== false && !this.menuOpen) content.focus({ preventScroll: true });
    } finally {
      if (request === this.pageRequest) content.setAttribute("aria-busy", "false");
    }
  },
  async selectWorkspace(workspace) {
    if (!Object.hasOwn(navigationGroups, workspace)) return;
    const page = this.lastPages[workspace] || navigationGroups[workspace].start;
    await this.renderPage(page, { workspace, closeMenu: false, focus: false });
  },
  setNotifications(open, returnFocus = false) {
    const panel = document.getElementById("notification-panel");
    if (!panel) return;
    panel.hidden = !open;
    const button = document.getElementById("notifications");
    button.setAttribute("aria-expanded", String(open));
    if (returnFocus) button.focus();
  },
  setMobileMenu(open, returnFocus = true) {
    const wasOpen = this.menuOpen;
    this.menuOpen = open && window.matchMedia("(max-width: 980px)").matches;
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("open", this.menuOpen);
    document.getElementById("sidebar-backdrop").hidden = !this.menuOpen;
    document.getElementById("main-area").inert = this.menuOpen;
    document.body.classList.toggle("menu-open", this.menuOpen);
    document.getElementById("mobile-menu")?.setAttribute("aria-expanded", String(this.menuOpen));
    if (this.menuOpen) {
      sidebar.setAttribute("role", "dialog");
      sidebar.setAttribute("aria-modal", "true");
      document.getElementById("sidebar-close").focus();
    } else {
      sidebar.removeAttribute("role");
      sidebar.removeAttribute("aria-modal");
      if (wasOpen && returnFocus) document.getElementById("mobile-menu")?.focus();
    }
  },
  bindGlobal() {
    document.addEventListener("click", event => {
      const target = event.target;
      if (target.closest(".skip-link")) {
        event.preventDefault();
        document.getElementById("page-content").focus();
        return;
      }
      const pageLink = target.closest("[data-page]");
      if (pageLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) {
        event.preventDefault();
        this.renderPage(pageLink.dataset.page, { workspace: pageLink.dataset.targetWorkspace }).catch(reportNavigationError);
        return;
      }
      const workspace = target.closest("[data-workspace]");
      if (workspace) this.selectWorkspace(workspace.dataset.workspace).catch(reportNavigationError);
      const theme = target.closest("[data-theme-choice]");
      if (theme) { this.theme = theme.dataset.themeChoice; this.applyTheme(); }
      if (target.closest("#mobile-menu")) this.setMobileMenu(true);
      if (target.closest("#sidebar-close, #sidebar-backdrop")) this.setMobileMenu(false);
      if (target.closest("#notifications")) this.setNotifications(document.getElementById("notification-panel").hidden);
      else if (!target.closest("#notification-panel")) this.setNotifications(false);
      if (target.closest("#mark-notifications-read")) {
        document.getElementById("notification-count").hidden = true;
        document.getElementById("notifications").setAttribute("aria-label", "Уведомления: нет непрочитанных");
        document.getElementById("notification-status").textContent = "Всё прочитано";
        const button = document.getElementById("mark-notifications-read");
        button.innerHTML = icon("check") + "Все уведомления прочитаны";
        button.disabled = true;
        toast("Все уведомления отмечены прочитанными.");
      }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        if (this.menuOpen) { event.preventDefault(); this.setMobileMenu(false); }
        else if (!document.getElementById("notification-panel").hidden) { event.preventDefault(); this.setNotifications(false, true); }
      }
      if (event.key === "Tab" && this.menuOpen) {
        const focusable = [...document.getElementById("sidebar").querySelectorAll('a[href], button, select, summary')].filter(el => el.getClientRects().length && !el.disabled);
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    const restore = () => this.restoreLocation().catch(reportNavigationError);
    window.addEventListener("hashchange", restore);
    window.addEventListener("popstate", restore);
    window.matchMedia("(max-width: 980px)").addEventListener("change", () => this.setMobileMenu(false, false));
  }
};
function toast(message) {
  const region = document.getElementById("toast-region");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  region.append(el);
  setTimeout(() => el.remove(), 3500);
}
function reportNavigationError(error) {
  console.error(error);
  toast("Не удалось открыть страницу. Проверьте соединение и попробуйте ещё раз.");
}
window.toast = toast;
window.App = App;
window.navigate = id => App.renderPage(id).catch(reportNavigationError);
App.init().catch(error => {
  console.error(error);
  const content = document.getElementById("page-content");
  content.setAttribute("aria-busy", "false");
  content.innerHTML = '<div class="card"><h1>Не удалось загрузить интерфейс</h1><p class="muted">Обновите страницу. При локальном запуске откройте шаблон через HTTP-сервер.</p><button class="btn" onclick="location.reload()">Повторить</button></div>';
});
