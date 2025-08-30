

const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
  window.location.href = "index.html"; 
} else {
  let userDisplay = document.getElementById("currentUser");
  userDisplay.innerHTML = user.name;
  
}

function logout() {
  alert("Log out confirm!");
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html"; 
}
