function login() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!email || !password) {
    alert("Please enter all fields");
    return;
  }

  const storedValue = localStorage.getItem(email);
  if (!storedValue) {
    alert("No account found. Please register first.");
    return;
  }

  const accountDetails = JSON.parse(storedValue);

  if (accountDetails.password === password) {
    alert("Login successful! Welcome " + accountDetails.username);
    localStorage.setItem("loggedkey", email);
    window.location = "dashboard.html";
  } else {
    alert("Incorrect password. Try again.");
  }
}
