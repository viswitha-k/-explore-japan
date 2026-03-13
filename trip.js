const form = document.getElementById("tripForm");
const message = document.getElementById("formMessage");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

/* REAL TIME NAME VALIDATION */
nameInput.addEventListener("input", function(){

const namePattern = /^[A-Za-z\s]+$/;

if(!namePattern.test(nameInput.value)){
nameInput.style.border = "2px solid red";
message.style.color = "red";
message.textContent = "Name should contain only letters.";
}else{
nameInput.style.border = "2px solid green";
message.textContent = "";
}

});


form.addEventListener("submit", function(e){

e.preventDefault();

let name = nameInput.value.trim();
let email = emailInput.value.trim();
let destination = document.getElementById("destination").value;
let month = document.getElementById("month").value;
let people = document.getElementById("people").value;

/* NAME VALIDATION */
const namePattern = /^[A-Za-z\s]+$/;

if(!namePattern.test(name)){
message.style.color = "red";
message.textContent = "Name cannot contain numbers or symbols.";
return;
}

/* EMAIL VALIDATION */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
message.style.color = "red";
message.textContent = "Enter a valid email address.";
return;
}

/* REQUIRED FIELDS CHECK */

if(destination === "" || month === "" || people === ""){
message.style.color = "red";
message.textContent = "Please fill all required fields.";
return;
}

/* SUCCESS MESSAGE */

message.style.color = "green";
message.textContent = "Trip request submitted successfully!";

form.reset();

});