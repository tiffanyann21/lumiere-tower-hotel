const roomPrices = {
    "Classic Room": 2800,
    "Deluxe Room": 4500,
    "Family Suite": 7800
};

const roomImages = {
    "Classic Room": "https://irp.cdn-website.com/5f5d0298/dms3rep/multi/opt/Classic-Room1-min-dc01e2ab-640w.jpg",
    "Deluxe Room": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5nZtQifkw44132QJuw04h9ART6HFWov0mrky0tI5aJIzbdhJjcY3Vbv0&s=10",
    "Family Suite": "https://image-tc.galaxy.tf/wijpeg-aqolumwjs8hakl6ryslaxcb3s/family-suite-3-2023_standard.jpg?crop=112%2C0%2C1777%2C1333"
};

document.querySelectorAll(".room-card").forEach(card => {
    card.querySelector("img").src = roomImages[card.dataset.room];
});

function chooseRoom(name) {
    document.getElementById("roomType").value = name;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

function goToBooking() {
    document.getElementById("checkin").value =
        document.getElementById("quickCheckin").value;

    document.getElementById("checkout").value =
        document.getElementById("quickCheckout").value;

    document.getElementById("guests").value =
        document.getElementById("quickGuests").value;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

document.querySelectorAll("[data-choose-room]").forEach(button => {
    button.addEventListener("click", () => {
        chooseRoom(button.dataset.chooseRoom);
    });
});

document.getElementById("quickBookingButton")
    .addEventListener("click", goToBooking);

document.querySelectorAll(".amenity").forEach(button => {
    button.addEventListener("click", () => {
        const active = button.classList.toggle("active");
        button.setAttribute("aria-pressed", String(active));
    });
});

const overlay = document.getElementById("confirmationOverlay");
let previousFocus;

function closeConfirmation() {
    overlay.hidden = true;
    document.body.classList.remove("modal-open");

    if (previousFocus) {
        previousFocus.focus();
    }
}

function backToHotel() {
    closeConfirmation();

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("backToHotelButton")
    .addEventListener("click", backToHotel);

overlay.addEventListener("click", event => {
    if (event.target === overlay) {
        closeConfirmation();
    }
});

document.addEventListener("keydown", event => {
    if (overlay.hidden) return;

    if (event.key === "Escape") {
        closeConfirmation();
    }

    if (event.key === "Tab") {
        event.preventDefault();
        document.getElementById("backToHotelButton").focus();
    }
});

document.getElementById("reservationForm")
    .addEventListener("submit", event => {
        event.preventDefault();

        const confirmation = document.getElementById("confirmation");
        confirmation.textContent = "";

        const checkinValue = document.getElementById("checkin").value;
        const checkoutValue = document.getElementById("checkout").value;

        const checkin = new Date(checkinValue + "T00:00:00");
        const checkout = new Date(checkoutValue + "T00:00:00");

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (
            !checkinValue ||
            !checkoutValue ||
            Number.isNaN(checkin.getTime()) ||
            Number.isNaN(checkout.getTime()) ||
            checkin < today ||
            checkout <= checkin
        ) {
            confirmation.textContent =
                "Please select valid check-in and check-out dates.";
            return;
        }

        const quantity = Number(
            document.getElementById("quantity").value
        );

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
            confirmation.textContent =
                "Please select between 1 and 5 rooms.";
            return;
        }

        const room = document.getElementById("roomType").value;
        const guests = Number(document.getElementById("guests").value);
        const capacity = room === "Family Suite" ? 4 : 2;

        if (guests > capacity * quantity) {
            confirmation.textContent =
                "This room setup can hold up to " +
                (capacity * quantity) +
                " guests. Please adjust the room count or room type.";
            return;
        }

        const nights = Math.round(
            (checkout - checkin) / 86400000
        );

        const formatDate = value =>
            new Date(value + "T00:00:00").toLocaleDateString("en-PH", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });

        document.getElementById("summaryName").textContent =
            document.getElementById("fullName").value.trim();

        document.getElementById("summaryRoom").textContent = room;

        document.getElementById("summaryCheckin").textContent =
            formatDate(checkinValue);

        document.getElementById("summaryCheckout").textContent =
            formatDate(checkoutValue);

        document.getElementById("summaryGuests").textContent =
            guests + (guests === 1 ? " guest" : " guests");

        document.getElementById("summaryTotal").textContent =
            "₱" +
            (nights * roomPrices[room] * quantity)
                .toLocaleString("en-PH");

        previousFocus = document.activeElement;
        overlay.hidden = false;
        document.body.classList.add("modal-open");
        document.getElementById("backToHotelButton").focus();
    });

const now = new Date();

const todayString = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

["quickCheckin", "quickCheckout", "checkin", "checkout"].forEach(id => {
    document.getElementById(id).min = todayString;
});