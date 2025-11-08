"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scrollHeader = void 0;
const scrollHeader = (headerSelector, scrollThreshold = 100) => {
    const header = document.querySelector(headerSelector);
    window.addEventListener("scroll", () => {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > scrollThreshold);
        }
    });
};
exports.scrollHeader = scrollHeader;
