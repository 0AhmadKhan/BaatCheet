const startsessionButton = document.getElementById("startsessionButton");
const chatButton = document.getElementById("chatButton");
const filetransferButton = document.getElementById("filetransferButton");

const appcontentDiv = document.getElementById("app-content");

// Fetch the html for any App
async function fetchApp(ev, html_url, module_url) {
    console.log(ev);
    try {
        const response = await fetch(html_url);
        console.log(response);
        if (response.ok === true) {
            console.log("Response is ok!");
            const extractedHTML = await response.text();
            console.log(extractedHTML);
            appcontentDiv.innerHTML = extractedHTML;
            if (module_url !== undefined) {
                const importedModule = await import(module_url);
                console.log(importedModule);
                importedModule.init();
            }
        } else {
            console.log("Response is NOT ok!!");
        }
    } catch (e) {
        console.error(e);
        return;
    }
};

startsessionButton.addEventListener("click", (ev) => fetchApp(
    ev, "./apps/start_session/index.html", "./apps/start_session/test.js"
));
chatButton.addEventListener("click", (ev) => fetchApp(
    ev, "./apps/chat/index.html"
));
filetransferButton.addEventListener("click", (ev) => fetchApp(
    ev, "./apps/file_transfer/index.html"
));