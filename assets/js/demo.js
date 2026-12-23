/* Demo-only handlers. Replace these with application API calls when integrating. */
window.bindDemoPage = function () {
  const search = document.getElementById("table-search");
  const filter = document.getElementById("status-filter");
  if (search || filter) {
    const run = () => {
      const query = (search?.value || "").toLocaleLowerCase("ru");
      const status = filter?.value || "";
      let count = 0;
      document.querySelectorAll("#projects-table tbody tr").forEach(row => {
        const show = row.textContent.toLocaleLowerCase("ru").includes(query) && (!status || row.textContent.includes(status));
        row.hidden = !show;
        if (show) count++;
      });
      document.getElementById("table-count").textContent = count ? `Показано ${count} записей` : "Ничего не найдено. Измените запрос или статус.";
    };
    search?.addEventListener("input", run);
    filter?.addEventListener("change", run);
  }
  document.querySelectorAll(".demo-form").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    toast("Демонстрация: данные формы проверены и готовы к отправке.");
  }));
  const projectName = document.getElementById("settings-project-name");
  if (projectName) projectName.value = App.project.name;
  document.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => {
    const messages = {
      "save-settings": "Демонстрация: настройки проверены и готовы к сохранению.",
      "backup-demo": "Демонстрация: задание резервного копирования добавлено в очередь.",
      "updates-demo": "Демонстрация: список доступных обновлений актуален."
    };
    if (button.dataset.action === "quick-action") App.renderPage("create", { workspace: "demo" }).catch(reportNavigationError);
    else if (messages[button.dataset.action]) toast(messages[button.dataset.action]);
    else if (button.dataset.action === "export-report") {
      const data = '\ufeffПоказатель;Значение\nЗапросы;1,28 млн\nСреднее время ответа;142 мс\nОшибки;0,12%\n';
      const url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `demo-report-${App.project.id}.csv`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }));
  App.demoProfile ||= { name: "Пётр", email: "petr@example.com" };
  const profileForm = document.getElementById("profile-form");
  const showProfile = () => {
    const initial = Array.from(App.demoProfile.name)[0]?.toLocaleUpperCase("ru") || "П";
    document.getElementById("user-name").textContent = App.demoProfile.name;
    document.getElementById("user-avatar").textContent = initial;
    if (profileForm) {
      document.getElementById("profile-name").value = App.demoProfile.name;
      document.getElementById("profile-email").value = App.demoProfile.email;
      document.getElementById("profile-display-name").textContent = App.demoProfile.name;
      document.getElementById("profile-avatar").textContent = initial;
    }
  };
  showProfile();
  profileForm?.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("profile-name").value.trim();
    if (!name) { toast("Укажите имя пользователя."); document.getElementById("profile-name").focus(); return; }
    App.demoProfile = { name, email: document.getElementById("profile-email").value.trim() };
    showProfile();
    toast("Профиль обновлён в демо. Изменения действуют до перезагрузки страницы.");
  });
};
