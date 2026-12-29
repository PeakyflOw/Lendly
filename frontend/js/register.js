const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Get values from the form
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const preferredLanguage = document.getElementById("preferredLanguage").value;

    // Prepare the user data
    const userData = {
        username,
        email,
        password,
        preferredLanguage
    };

    try {

        const response = await fetch("https://lendly-hmfn.onrender.com/api/users", {//http://localhost:5000
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Account created successfully!";
            registerForm.reset();
        } else {
            message.textContent = data.message || "Registration failed.";
        }

    } catch (error) {
        message.textContent = "Could not connect to the server.";
        console.error(error);
    }

});