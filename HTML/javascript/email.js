function validateForm() {
    // Unconditional statements: get values and clear previous messages
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    let valid = true;

    // Conditional statements for Username
    if (username === "") {
        document.getElementById("usernameError").innerHTML = "Username cannot be empty.";
        valid = false;
    } else if (username.length < 7) {
        document.getElementById("usernameError").innerHTML = "Username must be at least 7 characters long.";
        valid = false;
    } else if (username.includes(" ")) {
        document.getElementById("usernameError").innerHTML = "Username cannot contain spaces.";
        valid = false;
    }

    // Conditional statements for Email
    let atPosition = email.indexOf("@");
    let dotPosition = email.lastIndexOf(".");

    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email cannot be empty.";
        valid = false;
    } else if (atPosition < 1 || dotPosition < atPosition + 2 || dotPosition + 2 >= email.length) {
        document.getElementById("emailError").innerHTML = "Please enter a valid email address.";
        valid = false;
    }

    // Conditional statements for Password
    if (password === "") {
        document.getElementById("passwordError").innerHTML = "Password cannot be empty.";
        valid = false;
    } else if (password.length < 8) {
        document.getElementById("passwordError").innerHTML = "Password must be at least 8 characters long.";
        valid = false;
    } else if (password === password.toLowerCase()) {
        document.getElementById("passwordError").innerHTML = "Password must include at least one uppercase letter.";
        valid = false;
    } else if (password === password.toUpperCase()) {
        document.getElementById("passwordError").innerHTML = "Password must include at least one lowercase letter.";
        valid = false;
    }

    // Conditional check for final result
    if (valid === true) {
        document.getElementById("successMessage").innerHTML = "Registration successful!";
    }

    // Unconditional return statement
    return false;
}