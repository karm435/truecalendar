// Builds the support address in the browser so it never appears as plain text in the HTML.
for (const element of document.querySelectorAll("[data-mail-user]")) {
  const host = element.dataset.mailHost.split(" ").join(".");
  const address = `${element.dataset.mailUser}@${host}`;
  const link = document.createElement("a");
  link.href = `mailto:${address}`;
  link.textContent = address;
  element.replaceChildren(link);
}
