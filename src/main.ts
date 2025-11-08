import { openModal } from "./modules/modal/modal";
import { scrollHeader } from "./modules/scroll/scroll";
import { loadPosts } from "./modules/posts/posts";

// Виклик модулів
openModal(".modal", "#openModal", "#closeModal");
scrollHeader("header");
loadPosts("#posts");
