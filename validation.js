// Simple validation for forms

document.addEventListener("submit", (e) => {
    const form = e.target;

    if (form.id === "regForm") {
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let pass = document.getElementById("password").value;

        if (name === "" || email === "" || pass === "") {
            alert("All registration fields are required!");
            e.preventDefault();
        }
    }

    if (form.id === "loginForm") {
        let email = document.getElementById("loginEmail").value;
        let pass = document.getElementById("loginPassword").value;

        if (email === "" || pass === "") {
            alert("Email and password are required!");
            e.preventDefault();
        }
    }
});
