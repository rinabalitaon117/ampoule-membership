const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // GET FORM VALUES
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const address = document.getElementById("address").value.trim();
    const birthdate = document.getElementById("birthdate").value;
    const membership = document.getElementById("membershipType").value;

    const invalidAlertMessage =
        "REGISTRATION UNSUCCESSFUL!\n\n" +
        "Please make sure you meet all requirements:\n" +
        "- Enter a valid 11-digit contact number (Example: 09171234567)\n" +
        "- You must be at least 18 years old to register for AMPOULE membership.";

    // CHECK CONTACT NUMBER
    if (!/^[0-9]{11}$/.test(contact)) {
        alert(invalidAlertMessage);
        return;
    }

    // CHECK AGE REQUIREMENT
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

    // CHECK IF APPLICANT IS AT LEAST 18
    if (age < 18) {
        alert(invalidAlertMessage);
        return;
    }

    // SUCCESSFUL REGISTRATION
    alert(
        "REGISTRATION SUCCESSFUL!\n\n" +
        "Welcome to AMPOULE!\n\n" +
        "Name: " + fullName + "\n" +
        "Email: " + email + "\n" +
        "Contact Number: " + contact + "\n" +
        "Membership: " + membership + "\n\n" +
        "Thank you for choosing AMPOULE!\n" +
        "Beauty begins with you."
    );

});