import { incrementCounter } from "../start_session/session.js";

export function init() {
    const testButton = document.getElementById("testButton");
    testButton.addEventListener("click", incrementCounter);
};