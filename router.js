const startsessionButton = document.getElementById("startsessionButton");
const chatButton = document.getElementById("chatButton");
const filetransferButton = document.getElementById("filetransferButton");

const appcontentDiv = document.getElementById("app-content");

// Fetch the html for any App
async function fetchHTML(ev, url) {
    console.log(ev);
    try {
        const response = await fetch(url);
        console.log(response);
        if (response.ok === true) {
            console.log("Response is ok!");
            const extractedHTML = await response.text();
            console.log(extractedHTML);
            appcontentDiv.innerHTML = extractedHTML;
        } else {
            console.log("Response is NOT ok!!");
        }
    } catch (e) {
        console.error(e);
        return;
    }
};

startsessionButton.addEventListener("click", (ev) => fetchHTML(
    ev, "apps/start_session/index.html"
));
chatButton.addEventListener("click", (ev) => fetchHTML(
    ev, "apps/chat/index.html"
));
filetransferButton.addEventListener("click", (ev) => fetchHTML(
    ev, "apps/file_transfer/index.html"
));