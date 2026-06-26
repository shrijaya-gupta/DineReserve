/* =========================
   RESTAURANT BOOKING
========================= */

function bookRestaurant(name) {
    localStorage.setItem("restaurantName", name);
    window.location.href = "reservation.html";
}

/* =========================
   SEARCH RESTAURANT
========================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        let value = searchInput.value.toLowerCase();

        let cards =
            document.querySelectorAll(".restaurant-card");

        cards.forEach(card => {

            let text =
                card.innerText.toLowerCase();

            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

/* =========================
   LOAD RESTAURANT NAME
========================= */

const restaurantTitle =
    document.getElementById("restaurantTitle");

if (restaurantTitle) {

    const selectedRestaurant =
        localStorage.getItem("restaurantName");

    restaurantTitle.innerText =
        selectedRestaurant || "Restaurant";

}

/* =========================
   RESERVATION SUBMIT
========================= */

const reservationForm =
    document.getElementById("reservationForm");

if (reservationForm) {

    reservationForm.addEventListener("submit", function (e) {

        e.preventDefault();
const name = document.getElementById("name").value.trim();
const phone = document.getElementById("phone").value.trim();
const date = document.getElementById("date").value;
const guests = document.getElementById("guests").value;

if (name.length < 3) {
    alert("Name must contain at least 3 characters.");
    return;
}

if (!/^[0-9]{10}$/.test(phone)) {
    alert("Enter a valid 10-digit phone number.");
    return;
}

const today = new Date().toISOString().split("T")[0];

if (date < today) {
    alert("Past date booking is not allowed.");
    return;
}

if (guests < 1 || guests > 20) {
    alert("Guests should be between 1 and 20.");
    return;
}
let reservations =
    JSON.parse(localStorage.getItem("reservations")) || [];

const selectedTable =
    localStorage.getItem("selectedTable");

const alreadyBooked = reservations.find(r =>
    r.date === document.getElementById("date").value &&
    r.time === document.getElementById("time").value &&
    r.table === selectedTable
);

if (alreadyBooked) {
    alert("This table is already booked for the selected time.");
    return;
}
        const reservation = {
            

            restaurant:
                localStorage.getItem("restaurantName"),

            name:
                document.getElementById("name").value,

            email:
                document.getElementById("email").value,

            phone:
                document.getElementById("phone").value,

            guests:
                document.getElementById("guests").value,

            date:
                document.getElementById("date").value,

            time:
                document.getElementById("time").value,

            occasion:
                document.getElementById("occasion").value,

            preorder:
                document.getElementById("preorder").value,

            table:
                localStorage.getItem("selectedTable")

        };

        localStorage.setItem(
            "reservation",
            JSON.stringify(reservation)
        );

        generateReservationID();

        window.location.href =
            "confirmation.html";

    });

}

/* =========================
   RESERVATION ID
========================= */

function generateReservationID() {

    const id =
        "RES" +
        Math.floor(
            100000 + Math.random() * 900000
        );

    localStorage.setItem(
        "reservationID",
        id
    );

}

/* =========================
   CONFIRMATION PAGE
========================= */

const reservationDetails =
    document.getElementById("reservationDetails");

if (reservationDetails) {

    const reservation =
        JSON.parse(
            localStorage.getItem("reservation")
        );

    const reservationID =
        localStorage.getItem("reservationID");

    if (reservation) {

        reservationDetails.innerHTML = `
            <h3>ID: ${reservationID}</h3>

            <p><strong>Restaurant:</strong>
            ${reservation.restaurant}</p>

            <p><strong>Name:</strong>
            ${reservation.name}</p>

            <p><strong>Date:</strong>
            ${reservation.date}</p>

            <p><strong>Time:</strong>
            ${reservation.time}</p>

            <p><strong>Guests:</strong>
            ${reservation.guests}</p>

            <p><strong>Table:</strong>
            ${reservation.table}</p>

            <p><strong>Occasion:</strong>
            ${reservation.occasion}</p>
        `;

    }

}

/* =========================
   LOYALTY REWARDS
========================= */

function addRewardPoints() {

    let points =
        Number(localStorage.getItem("points")) || 0;

    points += 50;

    localStorage.setItem("points", points);

}

const loyaltyPoints =
    document.getElementById("loyaltyPoints");

if (loyaltyPoints) {

    let points =
        Number(localStorage.getItem("points")) || 0;

    loyaltyPoints.innerText = points;

}

/* =========================
   REVIEW SYSTEM
========================= */

const reviewForm =
    document.getElementById("reviewForm");

if (reviewForm) {

    reviewForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const reviewText =
            document.getElementById("reviewText").value;

        let reviews =
            JSON.parse(
                localStorage.getItem("reviews")
            ) || [];

        reviews.push(reviewText);

        localStorage.setItem(
            "reviews",
            JSON.stringify(reviews)
        );

        alert("Review Submitted!");

        reviewForm.reset();

        loadReviews();

    });

}

function loadReviews() {

    const reviewList =
        document.getElementById("reviewList");

    if (!reviewList) return;

    let reviews =
        JSON.parse(
            localStorage.getItem("reviews")
        ) || [];

    reviewList.innerHTML = "";

    reviews.forEach(review => {

        reviewList.innerHTML += `
        <div class="review-item">
            ⭐⭐⭐⭐⭐
            <p>${review}</p>
        </div>
        `;

    });

}

loadReviews();

/* =========================
   WAITLIST
========================= */

function joinWaitlist() {

    let waitlist =
        JSON.parse(
            localStorage.getItem("waitlist")
        ) || [];

    const customer = {

        name:
            document.getElementById("name")
            ? document.getElementById("name").value
            : "Guest",

        joined:
            new Date().toLocaleTimeString()

    };

    waitlist.push(customer);

    localStorage.setItem(
        "waitlist",
        JSON.stringify(waitlist)
    );

    alert(
        `Added to waitlist.\nPosition: ${waitlist.length}`
    );

}

/* =========================
   SPECIAL OCCASION
========================= */

function showOccasionMessage() {

    const occasion =
        document.getElementById("occasion");

    const message =
        document.getElementById("occasionMessage");

    if (!occasion || !message) return;

    if (
        occasion.value === "Birthday"
    ) {

        message.innerHTML =
            "🎂 Birthday decorations available.";

    }

    else if (
        occasion.value === "Anniversary"
    ) {

        message.innerHTML =
            "❤️ Romantic table setup available.";

    }

    else {

        message.innerHTML = "";

    }

}

/* =========================
   PRE ORDER MENU
========================= */

function calculatePreOrder() {

    const menu =
        document.getElementById("preorder");

    const total =
        document.getElementById("menuTotal");

    if (!menu || !total) return;

    let amount = 0;

    switch (menu.value) {

        case "Pasta":
            amount = 350;
            break;

        case "Pizza":
            amount = 500;
            break;

        case "Burger":
            amount = 250;
            break;

        case "Steak":
            amount = 800;
            break;

        default:
            amount = 0;

    }

    total.innerHTML =
        "Estimated Bill: ₹" + amount;

}

/* =========================
   EMAIL SIMULATION
========================= */

function sendEmailSimulation() {

    console.log(
        "Reservation confirmation email sent."
    );

}

/* =========================
   QR CHECK-IN
========================= */

function checkInGuest() {

    alert(
        "QR Check-In Successful!"
    );

}

/* =========================
   NO SHOW TRACKER
========================= */

function markNoShow(customerName) {

    let noShows =
        JSON.parse(
            localStorage.getItem("noShows")
        ) || {};

    if (!noShows[customerName]) {

        noShows[customerName] = 1;

    } else {

        noShows[customerName]++;

    }

    localStorage.setItem(
        "noShows",
        JSON.stringify(noShows)
    );

}

function getNoShowCount(name) {

    let noShows =
        JSON.parse(
            localStorage.getItem("noShows")
        ) || {};

    return noShows[name] || 0;

}

/* =========================
   PAGE LOAD
========================= */

window.onload = () => {

    loadReviews();

};