function register() {
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !email || !password) {
    alert("Please enter all fields");
    return;
  }

  if (localStorage.getItem(email)) {
    alert("Email already exists. Please use a different email");
    return;
  }

  const accountDetails = { username, email, password };
  localStorage.setItem(email, JSON.stringify(accountDetails));
  alert("Account Registration completed");
  window.location = "index.html";
}
