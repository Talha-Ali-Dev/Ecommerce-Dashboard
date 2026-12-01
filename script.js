import { data } from "./data.js";

// Dashboard Buttons 
let dashboardBtns = document.querySelectorAll(".dash-btn");

dashboardBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        dashboardBtns.forEach((b) => {

            let target = document.getElementById(b.dataset.target);
            target.classList.add("hidden");

        })

        let target = document.getElementById(btn.dataset.target);
        target.classList.remove("hidden");

    })

});

// Mode Toggle 
let modeChanger = document.querySelector(".mode-toggler");
let html = document.documentElement;

let darkIcon = document.querySelector(".moon");
let lightIcon = document.querySelector(".sun");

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

});

let totalRevenueText = document.querySelector(".totalRevenue");
let totalOrdersText = document.querySelector(".totalOrders");

let newCustomersText = document.querySelector(".newCustomers");
let averageOrderText = document.querySelector(".averageValue");

// Total Revenue 
let rev = data.orders.map((order) => {

    return {

        ...order,
        status: "Delivered"

    };

});

let totalRevenue = rev.reduce((total, order) => {

    return total + order.amount * order.quantity

}, 0);

totalRevenueText.innerText = `$${totalRevenue}`

// Total Orders 
let totalOrders = data.orders.length;
totalOrdersText.innerText = `${totalOrders}`;

// Average Order Value 
let averageOrderValue = totalRevenue / totalOrders;
averageOrderText.innerText = `$${averageOrderValue}`

// New Customers 
const today = new Date();
const last30Days = new Date();

last30Days.setDate(today.getDate() - 30);

const recentCusotmers = data.customers.filter((customer) => {

    const customerDate = new Date(customer.joinedAt);

    return customerDate >= last30Days && customerDate <= today;

});

newCustomersText.innerText = recentCusotmers.length;

// Traffic Sources 
let trafficSourceContent = document.querySelector(".traffic-sources-content")

let trafficSources = data.trafficSources.filter((source) => {

    if (source.period === "This Month") {

        return source

    }

})

trafficSources.forEach((s) => {

    trafficSourceContent.insertAdjacentHTML("beforeend", `

        <div class="grid grid-cols-8 items-center mt-2">

                            <div class="flex justify-start items-center gap-2 shrink-0">

                                <div
                                    class="size-8 rounded-md flex justify-center items-center text-accent bg-accent-soft">

                                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M9 6l6 6-6 6"></path>
                                    </svg>

                                </div>

                                <p class="text-sm">${s.source}</p>

                            </div>

                            <div class="w-full flex-1 flex gap-4 justify-center items-center col-span-7">

                                <div class="h-2 bg-accent-soft rounded-md w-full">
                                    <div class="h-full bg-accent" style="width: ${s.percentage}%"></div>
                                </div>

                                <p class="text-sm text-fg font-medium">${s.percentage}%</p>

                            </div>

                        </div>

        `)

})