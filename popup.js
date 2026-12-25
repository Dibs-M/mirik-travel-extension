// No network calls, no tracking — static reference data only.
// Keeping this file so future versions can add live data via an API if desired.
document.addEventListener("DOMContentLoaded", () => {
  const link = document.getElementById("bookLink");
  if (link) {
    link.addEventListener("click", () => {
      // purely informational; no analytics collected
    });
  }
});
