// import { data } from "./data";

// Dashboard Buttons 
let dashboardBtns = document.querySelectorAll(".dash-btn");

dashboardBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        dashboardBtns.forEach((b) => {

            let target = document.getElementById(b.dataset.target);
            target.classList.add("hidden")

        })

        let target = document.getElementById(btn.dataset.target);
        target.classList.remove("hidden")

    })

})

// Mode Toggle 
let modeChanger = document.querySelector(".mode-toggler");
let html = document.documentElement;
let darkIcon = document.querySelector(".moon")
let lightIcon = document.querySelector(".sun")

modeChanger.addEventListener("click", () => {

    if (html.dataset.theme === "light") {

        html.dataset.theme = "dark";

        lightIcon.classList.remove("hidden")
        darkIcon.classList.add("hidden")

    }
    else {
        html.dataset.theme = "light";

        lightIcon.classList.add("hidden")
        darkIcon.classList.remove("hidden")

    }

})