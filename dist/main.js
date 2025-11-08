"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const modal_1 = require("./modules/modal/modal");
const scroll_1 = require("./modules/scroll/scroll");
const posts_1 = require("./modules/posts/posts");
// Виклик модулів
(0, modal_1.openModal)(".modal", "#openModal", "#closeModal");
(0, scroll_1.scrollHeader)("header");
(0, posts_1.loadPosts)("#posts");
