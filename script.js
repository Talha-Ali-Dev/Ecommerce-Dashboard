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
let rev = data.orders.filter((order) => {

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

          <div class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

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

// Best Selling Prods 
let bestSellingProductstable = document.querySelector(".best-selling-product");

let bestSellingProducts = rev.filter((prod) => {

    if (prod.amount > 180) {
        return prod
    }

})

const best10 = bestSellingProducts.slice(0, 11)

best10.forEach((best) => {

    bestSellingProductstable.insertAdjacentHTML("beforeend", `

        <tr class="text-fg text-sm border-b border-neutral-300">
                                    <td class="py-2 pl-2">${best.quantity}</td>
                                    <td class="px-2 py-2" colspan="3">
                                        <div class="flex justify-start items-center gap-2">
                                            <div
                                                class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

                                                ${best.icon}

                                            </div>
                                            <p> ${best.product}</p>
                                        </div>
                                    </td>
                                    <td class="px-2 py-2">${best.customerId}</td>
                                    <td class="px-2 py-2">$${best.amount}</td>
                                </tr>

        ` )

})

// All Orders 
let allOrdersTable = document.querySelector(".all-orders-table");

data.orders.forEach((order) => {

    allOrdersTable.insertAdjacentHTML("beforeend", `
    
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

                                    <td class="px-2 py-2">$${order.amount}</td>

                                    <td class="px-2 py-2">
                                        <p class="px-1.5 py-1.5 ${statusStyles[order.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                            id="status">${order.status}</p>
                                    </td>


                                </tr>
       
    `)

})

// Orders Tab 
let orderBtn = document.querySelectorAll(".order-btn");

orderBtn.forEach((btn) => {

    btn.addEventListener("click", () => {

        orderBtn.forEach((b) => {
            let target = document.getElementById(b.dataset.target);
            target.classList.add("hidden")
        })

        let target = document.getElementById(btn.dataset.target);
        target.classList.remove("hidden")
    })


})

// All Orders 
let deliveredOrdersTable = document.querySelector(".delivered-orders");
let processingOrdersTable = document.querySelector(".processing-products-table");

let pendingOrdersTable = document.querySelector(".pending-products-table");
let cancelledOrdersTable = document.querySelector(".cancelled-products-table");

// All 
data.orders.forEach((product) => {

    if (product.status === "Delivered") {

        deliveredOrdersTable.insertAdjacentHTML("beforeend", `
        
        <tr class="text-fg text-sm border-b border-neutral-300">

                                    <td class="py-2 pl-2">${product.orderId}</td>

                                    <td class="px-2 py-2">${product.customer}</td>

                                    <td class="px-2 py-2" colspan="2">

                                        <div class="flex justify-start items-center gap-2">
                                            <div
                                                class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

                                                ${product.icon}

                                            </div>
                                            <p> ${product.product}</p>
                                        </div>

                                    </td>

                                    <td class="px-2 py-2">$${product.amount}</td>

                                    <td class="px-2 py-2">
                                        <p class="px-1.5 py-1.5 ${statusStyles[product.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                            id="status">${product.status}</p>
                                    </td>


                                </tr>
        
        `)

    }

})

// Delivered 
data.orders.forEach((product) => {

    if (product.status === "Processing") {

        processingOrdersTable.insertAdjacentHTML("beforeend", `
        
        <tr class="text-fg text-sm border-b border-neutral-300">

                                    <td class="py-2 pl-2">${product.orderId}</td>

                                    <td class="px-2 py-2">${product.customer}</td>

                                    <td class="px-2 py-2" colspan="2">

                                        <div class="flex justify-start items-center gap-2">
                                            <div
                                                class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

                                                ${product.icon}

                                            </div>
                                            <p> ${product.product}</p>
                                        </div>

                                    </td>

                                    <td class="px-2 py-2">$${product.amount}</td>

                                    <td class="px-2 py-2">
                                        <p class="px-1.5 py-1.5 ${statusStyles[product.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                            id="status">${product.status}</p>
                                    </td>


                                </tr>
        
        `)

    }

})

// Pending 
data.orders.forEach((product) => {

    if (product.status === "Pending") {

        pendingOrdersTable.insertAdjacentHTML("beforeend", `
        
        <tr class="text-fg text-sm border-b border-neutral-300">

                                    <td class="py-2 pl-2">${product.orderId}</td>

                                    <td class="px-2 py-2">${product.customer}</td>

                                    <td class="px-2 py-2" colspan="2">

                                        <div class="flex justify-start items-center gap-2">
                                            <div
                                                class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

                                                ${product.icon}

                                            </div>
                                            <p> ${product.product}</p>
                                        </div>

                                    </td>

                                    <td class="px-2 py-2">$${product.amount}</td>

                                    <td class="px-2 py-2">
                                        <p class="px-1.5 py-1.5 ${statusStyles[product.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                            id="status">${product.status}</p>
                                    </td>


                                </tr>
        
        `)

    }

})

// Cancelled 
data.orders.forEach((product) => {

    if (product.status === "Cancelled") {

        cancelledOrdersTable.insertAdjacentHTML("beforeend", `
        
        <tr class="text-fg text-sm border-b border-neutral-300">

                                    <td class="py-2 pl-2">${product.orderId}</td>

                                    <td class="px-2 py-2">${product.customer}</td>

                                    <td class="px-2 py-2" colspan="2">

                                        <div class="flex justify-start items-center gap-2">
                                            <div
                                                class="size-10 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xl">

                                                ${product.icon}

                                            </div>
                                            <p> ${product.product}</p>
                                        </div>

                                    </td>

                                    <td class="px-2 py-2">$${product.amount}</td>

                                    <td class="px-2 py-2">
                                        <p class="px-1.5 py-1.5 ${statusStyles[product.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                            id="status">${product.status}</p>
                                    </td>


                                </tr>
        
        `)

    }

})


// Products 
let productGrid = document.querySelector(".product-grid");
let allCustomersTable = document.querySelector(".all-customers-table");

const productStyles = {
    Active: "bg-success/20 text-success",
    Low: "bg-accent-4/20 text-accent-4",
    Pending: "bg-accent-2/20 text-accent-2"
};

data.products.forEach((product) => {

    productGrid.insertAdjacentHTML("beforeend", `
        
          <div class="bg-surface p-6 rounded-md border border-surface-border text-muted flex flex-col gap-4">

                        <div
                            class="w-full h-40 rounded-md flex justify-center items-center text-accent bg-accent-soft text-7xl">

                            ${product.icon}

                        </div>

                        <div>

                            <p class="text-fg text-[16px] font-bold">Aero Wireless Headphones</p>
                            <p class="">${product.category} · ${product.stock} in stock</p>
                            
                        </div>

                        <div class="flex justify-between items-center">

                            <p class="price text-fg text-lg font-bold">$${product.price}</p>

                            <p class="px-3 py-1.5 ${productStyles[product.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-sm text-center"
                                id="status">${product.status}</p>

                        </div>

                </div>

        `)

})

// Customers 
data.customers.forEach((customer) => {

    allCustomersTable.insertAdjacentHTML("beforeend", `
        
        <tr class="text-fg text-sm border-b border-neutral-300">

                                <td class="px-2 py-2" colspan="2">

                                    <div class="flex justify-start items-center gap-2">
                                        <div
                                            class="size-8 rounded-md flex justify-center items-center text-accent bg-accent-soft text-xs font-bold">

                                            ${customer.initials}

                                        </div>
                                        <p> ${customer.name}</p>
                                    </div>

                                </td>

                                <td class="py-2 pl-2" colspan="2">${customer.email}</td>


                                <td class="px-2 py-2">${customer.orders}</td>

                                <td class="px-2 py-2">$${customer.totalSpent}</td>

                                <td class="px-2 py-2">
                                    <p class="px-1.5 py-1.5 ${productStyles[customer.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                        id="status">${customer.status}</p>
                                </td>


                            </tr>
        
        `)

})

// Total Customers 
let totalCustomers = document.querySelector(".totalCustomers");
let totalPageViews = document.querySelector(".totalPageViews");

let uniqueVisitors = document.querySelector(".uniqueVisitors");
let conversionRate = document.querySelector(".conversionRate");

let cartAbandon = document.querySelector(".cartAbandon");

let allCustomers = data.customers.length;

totalCustomers.innerText = allCustomers;

let analytics = data.analytics

analytics.kpis.filter((kpi) => {

    if (kpi.key === "pageViews") {

        totalPageViews.innerText = kpi.display

    }

    if (kpi.key === "uniqueVisitors") {

        uniqueVisitors.innerText = kpi.display

    }

    if (kpi.key === "conversionRate") {

        conversionRate.innerText = kpi.display

    }

    if (kpi.key === "cartAbandon") {

        cartAbandon.innerText = kpi.display

    }

})

// Total Customers 
let barChartWeekly = document.querySelector(".bar-chart-weekly");

let quarterlySales = data.analytics.salesByWeek.Quarterly;

function renderSalesChart(quarterlySales) {

    const maxRevenue = Math.max(

        ...quarterlySales.map((sale) => {

            return sale.revenue;

        })
    )

    barChartWeekly.innerHTML = quarterlySales.map((item) => {

        const barHeight = (item.revenue / maxRevenue) * 100;

        return `
        
            <div class="flex flex-col gap-4 items-center justify-end">

                <div class="bar w-10 bg-accent rounded-md" style="height: ${barHeight}%"></div>

                 <p>${item.week}</p>

            </div>

        `

    }).join("")

}

renderSalesChart(quarterlySales);

// Top Countries Grid 
let topCountriesBlock = document.querySelector(".top-countries-grid");

topCountriesBlock.innerHTML = data.analytics.topCountries.map((top) => {

    return `
    
    <div class="grid grid-cols-8 justify-between items-center mt-4">

                            <div class="col-span-2">
                                <p class="text-sm">${top.country}</p>
                            </div>

                            <div class="w-full flex-1 flex gap-4 justify-center items-center col-span-6">

                                <div class="h-2 bg-accent-soft rounded-md w-full">
                                    <div class="h-full bg-accent-2" style="width: ${top.percentage}%;"></div>
                                </div>
                                <P class="text-sm text-fg font-medium">${top.percentage}%</P>
                            </div>

                        </div>
    
    `

}).join("")


// Marketing Campaigns Grid 
const campaignStatusStyles = {
    Active: "bg-success/20 text-success",
    Paused: "bg-accent-4/20 text-accent-4",
    Expired: "bg-accent-4/20 text-accent-4",
    Draft: "bg-accent-2/20 text-accent-2",
    Scheduled: "bg-accent-3/20 text-accent-3",
    Completed: "bg-success/20 text-success"
};

let marketingCampaignGrid = document.querySelector(".marketing-campaigns-grid");

marketingCampaignGrid.innerHTML = data.marketingCampaigns.map((campaign) => {

    return `
<div class="bg-surface p-6 rounded-md border border-surface-border text-muted flex flex-col gap-2">

                        <div class="flex justify-between">

                            <div>

                                <h3 class="totalRevenue font-bold text-fg">${campaign.name}</h3>
                                <p class="text-xs">${campaign.channel}</p>

                            </div>

                            <div>
                                <p class="px-3 py-1.5 ${campaignStatusStyles[campaign.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                    id="status">${campaign.status}</p>
                            </div>

                        </div>

                        <div class="w-full flex-col flex gap-2 justify-center items-start mt-2">

                            <div class="h-2 bg-accent-soft rounded-md w-full">
                                <div class="h-full bg-linear-to-r from-accent to-accent-2" style="width: ${campaign.budgetUsedPercent}%"></div>
                            </div>
                            <P class="text-sm text-muted">${campaign.budgetUsedPercent}% of budget used</P>
                        </div>

                    </div>
`
}).join("");

// Discounts 
let discountTable = document.querySelector(".discount-table");

discountTable.innerHTML = data.discountCodes.map((discount) => {

    return `
    
    <tr class="text-fg text-sm border-b border-neutral-300">

                                    <td class="py-2 pl-2 text-fg font-bold" colspan="2">${discount.code}</td>


                                    <td class="px-2 py-2" colspan="2">

                                        <p>${discount.value}% off</p>

                                    </td>

                                    <td class="px-2 py-2">${discount.timesUsed}</td>

                                    <td class="px-2 py-2 flex justify-start items-start">
                                        <p class="px-4 py-1.5 ${campaignStatusStyles[discount.status] || "bg-neutral-200 text-neutral-600"} rounded-md font-semibold text-xs text-center"
                                            id="status">${discount.status}</p>
                                    </td>

                                    <td> 
                                    
                                    <label class="relative inline-flex w-12 h-6 cursor-pointer">

                                    <input type="checkbox" class="peer sr-only">

                                    <!-- Background -->
                                    <span
                                        class="absolute inset-0 rounded-full bg-[#7882c82e] peer-checked:bg-accent transition-colors duration-300"></span>

                                    <!-- White Circle -->
                                    <span
                                        class="absolute left-1 top-1 size-4 bg-white rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-6"></span>

                                </label>

                                    </td>


                                </tr>

    `

}).join("")