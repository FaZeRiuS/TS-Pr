export const scrollHeader = (headerSelector: string, scrollThreshold: number = 100): void => {
  const header = document.querySelector<HTMLElement>(headerSelector);
  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > scrollThreshold);
    }
  });
};
