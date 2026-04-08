const paletteColors = [
"#FADADD",
"#FFD6A5",
"#FDFFB6",
"#CAFFBF",
"#9BF6FF",
"#A0C4FF",
"#BDB2FF",
"#FFC6FF",
"#E2F0CB",
"#FFADAD",
"#D0F4DE",
"#F1C0E8",
"#CFBAF0",
"#A3C4F3",
"#FFCBF2"
];

let lastColor = "";

window.changeBackgroundColor = function () {
let newColor;

do {
newColor = paletteColors[Math.floor(Math.random() * paletteColors.length)];
} while (newColor === lastColor);

document.body.style.background = newColor;
lastColor = newColor;
};

window.validateForm = function () {
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const errorMessage = document.getElementById("errorMessage");

errorMessage.textContent = "";

if (name === "" && email === "") {
errorMessage.textContent = "Both fields are required!";
return false;
}

if (name === "") {
errorMessage.textContent = "Name is required!";
return false;
}

if (email === "") {
errorMessage.textContent = "Email is required!";
return false;
}

if (!email.includes("@")) {
errorMessage.textContent = "Please include an '@' in the email address.";
return false;
}

alert("Form submitted successfully!");
return true;
};