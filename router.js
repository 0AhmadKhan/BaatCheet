const startsessionButton = document.getElementById("startsessionButton");
const appcontentDiv = document.getElementById("app-content");

// Fetch the html for Start Session App
async function fetchHTML(ev) {
    console.log(ev);
    try {
        const response = await fetch("apps/start_session/index.html");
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

startsessionButton.addEventListener("click", fetchHTML);