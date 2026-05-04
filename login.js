function loginUser() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    alert("All fields required");
    return false;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let validUser = users.find(u => u.username === user && u.password === pass);

  if (validUser) {
    sessionStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", user);

    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Wrong username or password");
  }

  return false;
}