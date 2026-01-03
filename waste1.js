function login(event) {
  event.preventDefault(); 

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "" || password === "") {
    document.getElementById("message").innerText = "Please fill all fields!";
  } else {
    window.location.href = "home.html";
  }
}
