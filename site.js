// Builds the support address in the browser so it never appears as plain text in the HTML.
for (const element of document.querySelectorAll("[data-mail-user]")) {
  const host = element.dataset.mailHost.split(" ").join(".");
  const address = `${element.dataset.mailUser}@${host}`;
  const link = document.createElement("a");
  link.href = `mailto:${address}`;
  link.textContent = address;
  element.replaceChildren(link);
}

// Draws the pehar dial once it scrolls into view. Without JavaScript, or with reduced
// motion, the dial is shown fully drawn and never moves.
const dial = document.querySelector(".dial");
const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

if (dial && motionAllowed && "IntersectionObserver" in window) {
  dial.classList.add("is-armed");
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        dial.classList.add("is-drawn");
        observer.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  observer.observe(dial);
}
