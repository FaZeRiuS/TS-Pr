export const openModal = (modalSelector: string, buttonSelector: string, closeSelector: string): void => {
  const modal = document.querySelector<HTMLElement>(modalSelector);
  const openBtn = document.querySelector<HTMLElement>(buttonSelector);
  const closeBtn = document.querySelector<HTMLElement>(closeSelector);

  openBtn?.addEventListener("click", () => modal?.classList.add("visible"));
  closeBtn?.addEventListener("click", () => modal?.classList.remove("visible"));
};
