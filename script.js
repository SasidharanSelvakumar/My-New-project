
const form = document.querySelector("form");
const input = document.querySelector("input");

form.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const username = input.value.trim();

    if (username) {
        document.body.style.backgroundColor = "lightgreen";
    } else {
        document.body.style.backgroundColor = "lightcoral";
    }
});
