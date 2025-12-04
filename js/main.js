//Changes I made since last time: Moving the toggle theme code to page.js and adding the form button code
import initValidation from "./validation.js";

document.addEventListener("DOMContentLoaded", function(event) {    
   initValidation(); 
});

let formButton = document.getElementById('form-button');
let form = document.querySelector('form');
formButton.addEventListener('click', () => {
    if (form.style.display == "none" || form.style.display == "") {
        form.style.display = "block";
    } else {
        form.style.display = "none";
    }
});