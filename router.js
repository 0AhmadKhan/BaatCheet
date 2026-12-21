const startsessionButton = document.getElementById("startsessionButton");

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
        } else {
            console.log("Response is NOT ok!!");
        }
    } catch (e) {
        console.error(e);
        return;
    }
};

startsessionButton.addEventListener("click", fetchHTML);