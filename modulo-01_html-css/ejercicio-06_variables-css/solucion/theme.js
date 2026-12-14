const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("theme-toggle");
    btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
    });
});
// localStorage sirve para: guarda datos en el navegador del usuario para que no se pierdan al recargar o volver a abrir la pagina