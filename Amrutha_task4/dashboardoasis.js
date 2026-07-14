// Get Logged In User
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

// If user is not logged in
if (!loggedInUser) {

    alert("Please login first!");

    window.location.href = "index.html";

}

// Show Welcome Message
const welcomeUser = document.getElementById("welcomeUser");

welcomeUser.innerHTML = `Welcome, ${loggedInUser.name} 👋`;


// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "index.html";

});