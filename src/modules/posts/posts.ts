import { Post } from "../../types/types";

export const loadPosts = async (containerSelector: string, limit: number = 3): Promise<void> => {
  const container = document.querySelector<HTMLElement>(containerSelector);
  try {
    const res: Response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`);
    const data: Post[] = await res.json();
    if (container) {
      container.innerHTML = data.map(post => `<article><h3>${post.title}</h3><p>${post.body}</p></article>`).join("");
    }
  } catch (err) {
    console.error("Error loading posts:", err);
  }
};
