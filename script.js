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

// Recent Orders 
let recentOrderTable = document.querySelector(".recent-order-table");

const statusStyles = {
    Delivered: "bg-success/20 text-success",
    Processing: "bg-accent-3/20 text-accent-3",
    Pending: "bg-accent-2/20 text-accent-2",
    Cancelled: "bg-accent-4/20 text-accent-4"
};

let last10Days = new Date()
last10Days.setDate(today.getDate() - 10);

const recentOrders = data.orders.filter((order) => {

    const orderDate = new Date(order.createdAt);

    return orderDate >= last10Days && orderDate <= today;

});

recentOrders.forEach((order) => {

    recentOrderTable.insertAdjacentHTML("beforeend", `

     <tr class="text-fg text-sm border-b border-neutral-300">

        <td class="py-2 pl-2">${order.orderId}</td>

        <td class="px-2 py-2">${order.customer}</td>

        <td class="px-2 py-2" colspan="2">

         <div class="flex justify-start items-center gap-2">
          <div
            class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

            ${order.icon}

         </div>

         <p> ${order.product}</p>
        </div>

        </td>

        <td class="px-2 py-2">$${order.subtotal}</td>

        <td class="px-2 py-2">

        <p class="px-1.5 py-1.5 ${statusStyles[order.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
         id="status">${order.status}</p>
         
        </td>


    </tr>

    `)

})