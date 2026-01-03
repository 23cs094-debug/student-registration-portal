
function register() {
    let name = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name == "" || password == "") {
        document.getElementById("message").innerText = "Fill all fields";
    } 
    else if (password != confirmPassword) {
        document.getElementById("message").innerText = "Passwords do not match";
    } 
    else {
        document.getElementById("message").innerText = "Success";
    }
}



