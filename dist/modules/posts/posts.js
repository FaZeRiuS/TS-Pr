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
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPosts = void 0;
const loadPosts = (containerSelector_1, ...args_1) => __awaiter(void 0, [containerSelector_1, ...args_1], void 0, function* (containerSelector, limit = 3) {
    const container = document.querySelector(containerSelector);
    try {
        const res = yield fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`);
        const data = yield res.json();
        if (container) {
            container.innerHTML = data.map(post => `<article><h3>${post.title}</h3><p>${post.body}</p></article>`).join("");
        }
    }
    catch (err) {
        console.error("Error loading posts:", err);
    }
});
exports.loadPosts = loadPosts;
