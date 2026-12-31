import { incrementCounter } from "./session.js";

export function init() {
    const testButton = document.getElementById("testButton");
    testButton.addEventListener("click", incrementCounter);
};