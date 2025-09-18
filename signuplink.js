document.getElementById("signup-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    if (response.ok) {
      alert("User registered successfully!");
      displayLogInSection();
    } else {
      alert(result.error || "Registration failed");
    }
  } catch (error) {
    alert("Error: " + error.message);
  }
});
