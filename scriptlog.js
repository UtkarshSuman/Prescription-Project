const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit",function(event){
  event.preventDefault();
  const userName = document.getElementById("userName").value.trim();
  const password = document.getElementById("password").value.trim();

  if(userName === "user" && password ==="123"){
    window.location.href = "index.html"
  } else {
    alert("Invalid username or password. Try again!")
  }
});

