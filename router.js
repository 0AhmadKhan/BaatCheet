const startsessionButton = document.getElementById("startsessionButton");
const chatButton = document.getElementById("chatButton");
const filetransferButton = document.getElementById("filetransferButton");

const appcontentDiv = document.getElementById("app-content");

let activeModule = null;

// Fetch any App
async function fetchApp(html_url, module_url) {
    try {
        const response = await fetch(html_url);
        if (response.ok === true) {
            const extractedHTML = await response.text();
            if (activeModule !== null) {
                if (typeof activeModule.cleanup === "function") {
                    activeModule.cleanup();
                }
                activeModule = null;  
            }
            appcontentDiv.innerHTML = extractedHTML;
            if (module_url !== undefined) {
                activeModule = await import(module_url);
                activeModule.init();
            }
        } else {
            console.log("Response is NOT ok!!");
        }
    } catch (e) {
        console.error(e);
        return;
    }
};

startsessionButton.addEventListener("click", () => fetchApp(
    "./apps/start_session/index.html", "./apps/start_session/test.js"
));
chatButton.addEventListener("click", () => fetchApp(
    "./apps/chat/index.html", "./apps/chat/chat.js"
));
filetransferButton.addEventListener("click", () => fetchApp(
    "./apps/file_transfer/index.html"
));