document.getElementById("toggle-password").addEventListener("click", function () {
    const passwordField = document.getElementById("password-field");
    const toggleIcon = this.querySelector("i");

    if (passwordField.textContent === "********") {
        passwordField.textContent = "examplepassword"; // Altere para sua senha real
        toggleIcon.classList.remove("uil-eye-slash");
        toggleIcon.classList.add("uil-eye");
    } else {
        passwordField.textContent = "********";
        toggleIcon.classList.remove("uil-eye");
        toggleIcon.classList.add("uil-eye-slash");
    }
});
