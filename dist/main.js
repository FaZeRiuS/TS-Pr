"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// src/main.ts
const modal = document.querySelector(".modal");
const openBtn = document.querySelector("#openModal");
const closeBtn = document.querySelector("#closeModal");
const postsContainer = document.querySelector("#posts");
// Відкриття модалки
openBtn === null || openBtn === void 0 ? void 0 : openBtn.addEventListener("click", () => {
    modal === null || modal === void 0 ? void 0 : modal.classList.add("visible");
});
// Закриття модалки
closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => {
    modal === null || modal === void 0 ? void 0 : modal.classList.remove("visible");
});
// Подія скролу
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 100);
    }
});
// Завантаження даних із JSONPlaceholder
function loadPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
            const data = yield res.json();
            if (postsContainer) {
                postsContainer.innerHTML = data.map(post => `<article><h3>${post.title}</h3><p>${post.body}</p></article>`).join("");
            }
        }
        catch (err) {
            console.error("Помилка завантаження:", err);
        }
    });
}
loadPosts();
