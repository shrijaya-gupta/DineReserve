/* =========================
   PEAK HOURS CHART
========================= */

const peakCtx =
document.getElementById("peakChart");

if(peakCtx){

new Chart(peakCtx,{

    type:"bar",

    data:{

        labels:[
            "5 PM",
            "6 PM",
            "7 PM",
            "8 PM",
            "9 PM"
        ],

        datasets:[{

            label:"Bookings",

            data:[
                15,
                30,
                50,
                40,
                25
            ]

        }]

    }

});

}

/* =========================
   TREND CHART
========================= */

const trendCtx =
document.getElementById("trendChart");

if(trendCtx){

new Chart(trendCtx,{

    type:"line",

    data:{

        labels:[
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],

        datasets:[{

            label:"Reservations",

            data:[
                20,
                35,
                28,
                45,
                60,
                80,
                70
            ],

            fill:false

        }]

    }

});

}

/* =========================
   REVENUE CHART
========================= */

const revenueCtx =
document.getElementById("revenueChart");

if(revenueCtx){

new Chart(revenueCtx,{

    type:"doughnut",

    data:{

        labels:[
            "Lunch",
            "Dinner",
            "Events"
        ],

        datasets:[{

            data:[
                25,
                55,
                20
            ]

        }]

    }

});

}

/* =========================
   DYNAMIC STATS
========================= */

console.log(
"Analytics Loaded"
);

/* =========================
   SIMULATED LIVE BOOKINGS
========================= */

setInterval(()=>{

    console.log(
        "Checking new reservations..."
    );

},10000);