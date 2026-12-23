console.log("Test successfull!");

export function init(){
    const testButton = document.getElementById("testButton");
    testButton.addEventListener("click", () => 
        console.log("Test button clicked!")
    );
    document.addEventListener("keydown", (ev) =>
        console.log(ev.key)
    );
};