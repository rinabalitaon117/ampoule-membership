
const form = document.getElementById("registrationForm");

const upOverlay = document.getElementById("upOverlay");
const upBox = document.getElementById("upBox");
const upTitle = document.getElementById("upTitle");
const upMessage = document.getElementById("upMessage");
const upDetails = document.getElementById("upDetails");
const closeup = document.getElementById("closeup");

// SHOW CUSTOM -UP
function showup(type, title, message, details = "") {
    upBox.className = "up-box " + type;
    upTitle.textContent = title;
    upMessage.textContent = message;
    upDetails.textContent = details;

    upOverlay.style.display = "flex";
}

// CLOSE -UP
closeup.addEventListener("click", function() {
    upOverlay.style.display = "none";
});

// CHECK REGISTRATION FORM
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const address = document.getElementById("address").value.trim();
    const birthdate = document.getElementById("birthdate").value;
    const membership = document.getElementById("membershipType").value;

    // CHECK CONTACT NUMBER
    if (!/^[0-9]{11}$/.test(contact)) {
        showup(
            "error",
            "REGISTRATION FAILED",
            "Please enter a valid 11-digit contact number.",
            "Example: 09171234567"
        );
        return;
    }

    // CHECK AGE
    const today = new Date();
    const birth = new Date(birthdate + "T00:00:00");

    let age = today.getFullYear() - birth.getFullYear();
    const monthDifference = today.getMonth() - birth.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < birth.getDate())
    ) {
        age--;
    }

    if (age < 18) {
        showup(
            "error",
            "REGISTRATION FAILED",
            "Sorry! You must be at least 18 years old to register for AMPOULE membership."
        );
        return;
    }

    // SUCCESSFUL REGISTRATION
    showup(
        "success",
        "REGISTRATION SUCCESSFUL!",
        "Your registration is complete!\nWelcome to AMPOULE.",
        "Name: " + fullName + 
        "\nEmail: " + email +
        "\nContact Number: " + contact +
        "\nMembership: " + membership +
        "\n\nBeauty begins with you."
    );
});
