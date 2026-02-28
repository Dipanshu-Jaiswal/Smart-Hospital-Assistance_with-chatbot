// function showEmergency() {
//   alert("Call Emergency: +91 9876543210");
// }

// function submitForm() {
//   const name = document.getElementById("name").value;
//   const phone = document.getElementById("phone").value;

//   if (name === "" || phone === "") {
//     alert("Please fill all details.");
//     return;
//   }

//   alert("Appointment request submitted. We will call you soon.");
// }

// function toggleChat() {
//   const chatbox = document.getElementById("chatbox");
//   chatbox.style.display = chatbox.style.display === "block" ? "none" : "block";
// }

// function sendMessage() {
//   const input = document.getElementById("userInput");
//   const message = input.value.toLowerCase();
//   const chatBody = document.getElementById("chatBody");

//   if (message.trim() === "") return;

//   let response = "";

//   if (message.includes("emergency")) {
//     response = "Emergency number is +91 9876543210.";
//   } 
//   else if (message.includes("doctor")) {
//     response = "Doctors are available from 10AM to 6PM.";
//   } 
//   else if (message.includes("appointment")) {
//     response = "Please fill the appointment form above.";
//   } 
//   else {
//     response = "Ask about emergency, doctors or appointment.";
//   }

//   chatBody.innerHTML += "<p><strong>You:</strong> " + message + "</p>";
//   chatBody.innerHTML += "<p><strong>Bot:</strong> " + response + "</p>";

//   chatBody.scrollTop = chatBody.scrollHeight;
//   input.value = "";
// }


function showEmergency() {
  alert("Call Emergency: +91 9876543210");
}

function submitForm() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (name === "" || phone === "") {
    alert("Please fill all details.");
    return;
  }

  alert("Appointment request submitted. We will call you soon.");
}