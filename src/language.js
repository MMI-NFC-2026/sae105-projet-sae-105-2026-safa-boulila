document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const link = event.target.closest("a[data-language]");
  if (!(link instanceof HTMLAnchorElement)) {
    return;
  }

  document.cookie = `nf_lang=${link.dataset.language}; Path=/; Max-Age=31536000; SameSite=Strict`;
});