const API = "http://localhost:3000/api/auth";

// REGISTER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: registerForm.name.value,
      email: registerForm.email.value,
      password: registerForm.password.value,
      mobile: registerForm.mobile.value,
    };

    console.log("Form data:", data);

    if (!data.mobile) {
      alert("Mobile number is required");
      return;
    }

    try {
      const res = await axios.post(`${API}/register`, data, {
        withCredentials: true,
      });
      alert("Register Success");

      // Agar backend token return karta hai, save it
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      window.location.href = "index.html";
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      email: loginForm.email.value,
      password: loginForm.password.value,
    };

    try {
      const res = await axios.post(`${API}/login`, data, {
        withCredentials: true,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Success");
      window.location.href = "index.html";
    } catch (err) {
      alert("Invalid credentials");
    }
  });
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
