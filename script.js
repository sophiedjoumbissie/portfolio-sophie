const toggle = document.getElementById("toggleDark");

toggle.addEventListener("change", () => {

    document.body.classList.toggle("dark");

});