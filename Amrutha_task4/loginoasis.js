const togglePassword = document.querySelectorAll(".togglePassword");

togglePassword.forEach(toggle => {

    toggle.addEventListener("click", () => {

        const input = toggle.previousElementSibling;
        const icon = toggle.querySelector("i");

        if(input.type === "password"){

            input.type = "text";
            icon.classList.replace("fa-eye","fa-eye-slash");

        }else{

            input.type = "password";
            icon.classList.replace("fa-eye-slash","fa-eye");

        }

    });

});
const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");

if(passwordInput){

passwordInput.addEventListener("input",()=>{

    let password = passwordInput.value;

    let strength = 0;

    if(password.length >= 8) strength++;

    if(/[A-Z]/.test(password)) strength++;

    if(/[0-9]/.test(password)) strength++;

    if(/[!@#$%^&*]/.test(password)) strength++;

    switch(strength){

        case 1:
        strengthBar.style.width="25%";
        strengthBar.style.background="red";
        break;

        case 2:
        strengthBar.style.width="50%";
        strengthBar.style.background="orange";
        break;

        case 3:
        strengthBar.style.width="75%";
        strengthBar.style.background="gold";
        break;

        case 4:
        strengthBar.style.width="100%";
        strengthBar.style.background="limegreen";
        break;

        default:
        strengthBar.style.width="0%";

    }

});

}
const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = users.find(user => user.email === email);

        if (userExists) {
            alert("User already exists!");
            return;
        }

        users.push({
            name,
            email,
            password
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");

        window.location.href = "loginoasis.html";

    });

}
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const validUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!validUser) {

            alert("Invalid Email or Password!");

            return;
        }

        localStorage.setItem("loggedInUser", JSON.stringify(validUser));

        alert("Login Successful!");

        window.location.href = "dashboardoasis.html";
    });

}