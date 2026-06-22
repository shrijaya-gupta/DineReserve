/* =========================
   TABLE MAP SELECTION
========================= */

const tables = document.querySelectorAll(".table");

tables.forEach(table => {

    table.addEventListener("click", () => {

        // Reserved table can't be selected
        if (
            table.classList.contains("reserved")
        ) {
            alert("This table is already reserved.");
            return;
        }

        // Remove previous selection
        document
            .querySelectorAll(".table")
            .forEach(t => {

                if (
                    !t.classList.contains("reserved")
                ) {
                    t.classList.remove("selected");
                    t.classList.add("available");
                }

            });

        // Select clicked table
        table.classList.remove("available");
        table.classList.add("selected");

        // Save selected table
        localStorage.setItem(
            "selectedTable",
            table.dataset.table
        );

    });

});

/* =========================
   RESTORE SELECTED TABLE
========================= */

window.addEventListener("load", () => {

    const selectedTable =
        localStorage.getItem("selectedTable");

    if (!selectedTable) return;

    tables.forEach(table => {

        if (
            table.dataset.table === selectedTable &&
            !table.classList.contains("reserved")
        ) {

            table.classList.remove("available");
            table.classList.add("selected");

        }

    });

});

/* =========================
   TABLE STATUS COUNTER
========================= */

function countTables() {

    const available =
        document.querySelectorAll(".available").length;

    const reserved =
        document.querySelectorAll(".reserved").length;

    const selected =
        document.querySelectorAll(".selected").length;

    console.log(
        `Available: ${available}`
    );

    console.log(
        `Reserved: ${reserved}`
    );

    console.log(
        `Selected: ${selected}`
    );

}

countTables();

/* =========================
   SIMULATE TABLE OCCUPANCY
========================= */

function randomOccupancy() {

    const freeTables =
        document.querySelectorAll(".available");

    if (freeTables.length === 0) return;

    const randomIndex =
        Math.floor(
            Math.random() *
            freeTables.length
        );

    freeTables[randomIndex]
        .classList.remove("available");

    freeTables[randomIndex]
        .classList.add("reserved");

}

console.log(
    "Table Map Loaded Successfully"
);

/* =========================
   RESET TABLES
========================= */

function resetTables() {

    tables.forEach(table => {

        if (
            !table.classList.contains("reserved")
        ) {

            table.classList.remove("selected");
            table.classList.add("available");

        }

    });

    localStorage.removeItem(
        "selectedTable"
    );

}

/* =========================
   CHECK TABLE SELECTED
========================= */

function validateTableSelection() {

    const selected =
        localStorage.getItem("selectedTable");

    if (!selected) {

        alert(
            "Please select a table first."
        );

        return false;
    }

    return true;

}

/* =========================
   RESERVATION BUTTON CHECK
========================= */

const reservationForm =
    document.getElementById("reservationForm");

if (reservationForm) {

    reservationForm.addEventListener(
        "submit",
        function (e) {

            if (
                !validateTableSelection()
            ) {

                e.preventDefault();

            }

        }
    );

}

/* =========================
   TABLE INFO TOOLTIP
========================= */

tables.forEach(table => {

    table.addEventListener("mouseenter", () => {

        table.title =
            "Table: " +
            table.dataset.table;

    });

});

/* =========================
   GUEST BASED SUGGESTION
========================= */

const guestInput =
    document.getElementById("guests");

if (guestInput) {

    guestInput.addEventListener(
        "change",
        () => {

            const guests =
                Number(guestInput.value);

            if (guests >= 6) {

                alert(
                    "Large group detected. Suggested Tables: T4 or T6"
                );

            }

        }
    );

}

/* =========================
   AUTO CLEAR OLD SELECTION
========================= */

window.addEventListener("beforeunload", () => {

    console.log(
        "Saving current table selection..."
    );

});

/* =========================
   DEBUG
========================= */

console.log(
    "Selected Table:",
    localStorage.getItem("selectedTable")
);