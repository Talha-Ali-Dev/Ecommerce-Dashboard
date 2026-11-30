// Dashboard Buttons 
let dashboardBtns = document.querySelectorAll(".dash-btn");

dashboardBtns.forEach((btn)=>{

    btn.addEventListener("click", ()=>{

    dashboardBtns.forEach((b)=>{
        let target = document.getElementById(b.dataset.target);
        target.classList.add("hidden")
    })

        let target = document.getElementById(btn.dataset.target);
        target.classList.remove("hidden")
        
    })
    
})