"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openModal = void 0;
const openModal = (modalSelector, buttonSelector, closeSelector) => {
    const modal = document.querySelector(modalSelector);
    const openBtn = document.querySelector(buttonSelector);
    const closeBtn = document.querySelector(closeSelector);
    openBtn === null || openBtn === void 0 ? void 0 : openBtn.addEventListener("click", () => modal === null || modal === void 0 ? void 0 : modal.classList.add("visible"));
    closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => modal === null || modal === void 0 ? void 0 : modal.classList.remove("visible"));
};
exports.openModal = openModal;
