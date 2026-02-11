const BASE_URL = "http://localhost:3000";
const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // 1️⃣ Collect form data
  const data = {
    name: form.name.value,
    email: form.email.value,
    password: form.password.value,
    mobile: form.mobile.value, // make sure input field exists in HTML
  };

  console.log("Form data:", data);

  if (!data.mobile) {
    alert("Mobile number is required");
    return; // form submit roko
  }

  // 2️⃣ Send POST request
  try {
    const res = await axios.post(`${BASE_URL}/api/auth/register`, data);

    alert("Register Success");
    window.location.href = "login.html";

    console.log(res.data);
  } catch (err) {
    console.log(err);
    alert(err.response?.data?.message || "Error");
  }
});

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
