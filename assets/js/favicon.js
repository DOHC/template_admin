(function () {
  "use strict";

  const projects = new Set([
    "apak-id", "apak-backup", "apak-monitoring", "apak-hosting",
    "apak-notifications", "asg-tracker", "apak-kvn", "apak-unit", "demo"
  ]);

  window.setProjectFavicon = function (projectId, defaultProjectId) {
    const fallback = projects.has(defaultProjectId) ? defaultProjectId : "apak-backup";
    const id = projects.has(projectId) ? projectId : fallback;
    const base = "logos/" + id + "/";
    const icons = id === "demo" ? [
      { rel: "icon", type: "image/svg+xml", sizes: "any", href: "projects/demo/logo.svg" }
    ] : [
      { rel: "icon", type: "image/x-icon", sizes: "16x16 32x32 48x48", href: base + "favicon.ico" },
      { rel: "icon", type: "image/svg+xml", sizes: "any", href: base + "favicon.svg" },
      { rel: "apple-touch-icon", type: "image/png", sizes: "180x180", href: base + "apple-touch-icon.png" }
    ];

    document.head.querySelectorAll("link[data-project-favicon]").forEach(link => link.remove());
    icons.forEach(attributes => {
      const link = document.createElement("link");
      link.setAttribute("data-project-favicon", "");
      Object.entries(attributes).forEach(([name, value]) => link.setAttribute(name, value));
      document.head.appendChild(link);
    });
  };
}());
