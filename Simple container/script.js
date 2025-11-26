document.getElementById("RegistrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("Name").value.trim();
    let email = document.getElementById("Email").value.trim();
    let password = document.getElementById("Password").value.trim();
    let message = document.getElementById("Message");

    message.textContent = "";
    message.style.color = "red";

    if(name == "" || email == "" || password== ""){
        message.textContent = "All fields are required!";
        return;
    }

    let emailFormat = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!emailFormat.test(email)){
        message.textContent = "Email is in wrong format!";
        return;
    }
    message.style.color = "green";
    message.textContent = "Form Submitted Successfully!";

});