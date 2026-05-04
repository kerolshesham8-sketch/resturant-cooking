function signupUser() {
  let user = document.getElementById("newUsername").value;
  let pass = document.getElementById("newPassword").value;
  let confirmPass = document.getElementById("confirmPassword").value;

  if (user === "" || pass === "" || confirmPass === "") {
    alert("All fields required");
    return false;
  }

  if (pass !== confirmPass) {
    alert("Passwords do not match");
    return false;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let exist = users.find(u => u.username === user);
  if (exist) {
    alert("Username already exists");
    return false;
  }

  users.push({ username: user, password: pass });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created successfully!");
  window.location.href = "login.html";

  return false;
}