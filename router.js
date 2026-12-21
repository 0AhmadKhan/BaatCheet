const startsessionButton = document.getElementById("startsessionButton");


// Fetch the html for Start Session App
async function fetchHTML(ev) {
    console.log(ev);
    try {
        response = await fetch("apps/start_session/index.html");
    } catch (e) {
        console.error(e);
        return;
    }
    console.log(response);
};

startsessionButton.addEventListener("click", fetchHTML);