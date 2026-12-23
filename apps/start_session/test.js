console.log("Test successfull!");

function key_logger(ev) {
    console.log(ev.key);
};

export function init() {
    const testButton = document.getElementById("testButton");
    testButton.addEventListener("click", () => 
        console.log("Test button clicked!")
    );
    document.addEventListener("keydown", key_logger);
};

export function cleanup() {
    document.removeEventListener("keydown", key_logger);
};