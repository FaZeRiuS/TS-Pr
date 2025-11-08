// src/main.ts
const modal: HTMLElement | null = document.querySelector(".modal");
const openBtn: HTMLElement | null = document.querySelector("#openModal");
const closeBtn: HTMLElement | null = document.querySelector("#closeModal");
const postsContainer: HTMLElement | null = document.querySelector("#posts");

// Відкриття модалки
openBtn?.addEventListener("click", (): void => {
  modal?.classList.add("visible");
});

// Закриття модалки
closeBtn?.addEventListener("click", (): void => {
  modal?.classList.remove("visible");
});

// Подія скролу
window.addEventListener("scroll", (): void => {
  const header = document.querySelector("header");
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 100);
  }
});

// Завантаження даних із JSONPlaceholder
async function loadPosts(): Promise<void> {
  try {
    const res: Response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
    const data: { title: string; body: string }[] = await res.json();
    if (postsContainer) {
      postsContainer.innerHTML = data.map(post =>
        `<article><h3>${post.title}</h3><p>${post.body}</p></article>`
      ).join("");
    }
  } catch (err) {
    console.error("Помилка завантаження:", err);
  }
}

loadPosts();
