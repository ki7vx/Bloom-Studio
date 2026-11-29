// ===== Feature 1: Display current date and time (all pages) =====
function showDateTime() {
    var box = document.getElementById("datetime");
    if (box) {
        var now = new Date();
        box.textContent = now.toLocaleDateString() + " - " + now.toLocaleTimeString();
    }
}
showDateTime();
setInterval(showDateTime, 1000);

// ===== Feature 2: Greeting message based on time (index page) =====
var greeting = document.getElementById("greeting");
if (greeting) {
    var hour = new Date().getHours();
    if (hour < 12) {
        greeting.textContent = "Good morning! Welcome to Bloom Studio";
    } else if (hour < 18) {
        greeting.textContent = "Good afternoon! Welcome to Bloom Studio";
    } else {
        greeting.textContent = "Good evening! Welcome to Bloom Studio";
    }
}

// ===== Feature 3: Show / hide details (collection page) =====
var toggleButtons = document.querySelectorAll(".toggle-btn");
toggleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        var details = btn.nextElementSibling;
        if (details.style.display === "block") {
            details.style.display = "none";
            btn.textContent = "Show Details";
        } else {
            details.style.display = "block";
            btn.textContent = "Hide Details";
        }
    });
});

// ===== Order page =====
var orderForm = document.getElementById("orderForm");

if (orderForm) {
    var prices = {
        "Rose Elegance": 150,
        "Soft Bloom": 120,
        "Pure Romance": 180,
        "Sunny Days": 140,
        "Pink Dream": 160,
        "Garden Fresh": 200
    };
    var sizeFactor = { "Small": 1, "Medium": 1.5, "Large": 2 };

    // ===== Feature 4: Calculate total price =====
    function calculateTotal() {
        var flower = document.getElementById("flowers").value;
        var size = document.getElementById("size").value;
        var quantity = parseInt(document.getElementById("quantity").value);
        var totalBox = document.getElementById("total");

        if (isNaN(quantity) || quantity < 1) {
            totalBox.textContent = "Total Price: 0 SAR";
            return 0;
        }
        var total = prices[flower] * sizeFactor[size] * quantity;
        totalBox.textContent = "Total Price: " + total + " SAR";
        return total;
    }

    document.getElementById("flowers").addEventListener("change", calculateTotal);
    document.getElementById("size").addEventListener("change", calculateTotal);
    document.getElementById("quantity").addEventListener("input", calculateTotal);
    calculateTotal();

    // ===== Feature 5: Form validation =====
    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var name = document.getElementById("name").value.trim();
        var email = document.getElementById("email").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var flower = document.getElementById("flowers").value;
        var size = document.getElementById("size").value;
        var quantity = document.getElementById("quantity").value;
        var date = document.getElementById("date").value;
        var message = document.getElementById("message").value.trim();
        var error = document.getElementById("errorMsg");

        // Name must be at least 3 characters
        if (name.length < 3) {
            error.textContent = "Please enter your full name (at least 3 characters).";
            return;
        }
        // Saudi phone number: 05xxxxxxxx (10 digits)
        if (!/^05[0-9]{8}$/.test(phone)) {
            error.textContent = "Phone number must start with 05 and have 10 digits.";
            return;
        }
        // Delivery date must not be in the past
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        if (new Date(date) < today) {
            error.textContent = "Delivery date cannot be in the past.";
            return;
        }

        error.textContent = "";

        // ===== Feature 6: Send data to another page (confirmation.html) =====
        var order = {
            name: name,
            email: email,
            phone: phone,
            flower: flower,
            size: size,
            quantity: quantity,
            date: date,
            message: message,
            total: calculateTotal()
        };
        localStorage.setItem("bloomOrder", JSON.stringify(order));
        alert("Thank you " + name + "! Your order was received.");
        window.location.href = "confirmation.html";
    });
}

// ===== Feature 7: Display the order data (confirmation page) =====
var summary = document.getElementById("summary");
if (summary) {
    var saved = localStorage.getItem("bloomOrder");
    if (saved) {
        var o = JSON.parse(saved);
        summary.innerHTML =
            "<table>" +
            "<tr><th>Name</th><td>" + o.name + "</td></tr>" +
            "<tr><th>Email</th><td>" + o.email + "</td></tr>" +
            "<tr><th>Phone</th><td>" + o.phone + "</td></tr>" +
            "<tr><th>Bouquet</th><td>" + o.flower + "</td></tr>" +
            "<tr><th>Size</th><td>" + o.size + "</td></tr>" +
            "<tr><th>Quantity</th><td>" + o.quantity + "</td></tr>" +
            "<tr><th>Delivery Date</th><td>" + o.date + "</td></tr>" +
            "<tr><th>Message</th><td>" + (o.message || "-") + "</td></tr>" +
            "<tr><th>Total</th><td>" + o.total + " SAR</td></tr>" +
            "</table>";
    } else {
        summary.textContent = "No order found. Please place an order first.";
    }
}
