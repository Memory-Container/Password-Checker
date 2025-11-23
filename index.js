const passwordInput = document.querySelector("#input")
const strengthText = document.querySelector(".strength");
function changeStrengthText(text, color) {
    strengthText.textContent = text
    strengthText.style.color = color
}
function checkPassword() {
    let pass = passwordInput.value
    let score = 0;
    if (pass.length == 0) {
        changeStrengthText("Enter a password first!", "black")
        return;
    }
    if (pass.length >= 8) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[A-Z]/.test(pass)) score++;

    if (/[0-9!@#$%^&*()_\-+=]/.test(pass)) {
        score++
    }
    if (score == 1) {
        changeStrengthText("Password strength: Weak", "red")
    } else if (score >= 2 && score <= 3) {
        changeStrengthText("Password strength: Medium", "orange")
    } else if (score == 4) {
        changeStrengthText("Password strength: Strong", "green")
    } else {
        changeStrengthText("", "")
    }
}