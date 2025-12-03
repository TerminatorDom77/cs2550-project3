export default function initValidation(){
    let form = document.querySelector('form');
    for (let input of form.querySelectorAll("input[type='text']")){
        input.addEventListener("change", () => {
            checkFormat();
        })
    }
    form.addEventListener('submit', function(event) {
        if (!checkFormat()){
            event.preventDefault();
        }else {
            let submissionMessage = document.getElementById("submission-message");
            submissionMessage.style.display = "block";
            let closeButton = submissionMessage.querySelector("button");
            closeButton.addEventListener("click", () => {
                submissionMessage.style.display = "none";
            });
        }
    });
}

function checkFormat(){
    let formErrors = document.getElementById("form-errors");
    let errorsList = document.createElement("ul");
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let city = document.getElementById("city").value;
    let state = document.getElementById("state").value;
    let zip = document.getElementById("zip").value;
    let cell = document.getElementById("cell").value;
    let email = document.getElementById("email").value;
    let stateAbbreviations = [
        'AL', 'AK', 'AS', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FM', 'FL', 'GA',
        'GU', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MH', 'MD', 'MA',
        'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND',
        'MP', 'OH', 'OK', 'OR', 'PW', 'PA', 'PR', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT',
        'VT', 'VI', 'VA', 'WA', 'WV', 'WI', 'WY'
        ];
    let zipPattern = /^\d{5}(-\d{4})?$/;
    let cellPattern = /^\d{3}-\d{3}-\d{4}$/;
    let emailPattern = /^\S+@\S+\.\S+$/;
    for (let child of formErrors.children){
        formErrors.removeChild(child);
    };
    for (let input of document.querySelectorAll(".invalid-input")){
        input.classList.remove("invalid-input");
    }

    if (!name.trim()){
        document.getElementById("name").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "Name is required.";
        errorsList.appendChild(el);
    }
    if (!address.trim()){
        document.getElementById("address").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "Address is required.";
        errorsList.appendChild(el);
    }
    if (!city.trim()){
        document.getElementById("city").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "City is required.";
        errorsList.appendChild(el);
    }
    if (!stateAbbreviations.includes(state.toUpperCase())){
        document.getElementById("state").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "State field is empty or you didn't enter a valid two character abbreviation.";
        errorsList.appendChild(el);
    }
    if (!zipPattern.test(zip)){
        document.getElementById("zip").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "Zip code is not in valid format (5 digits or 5+4 digits).";
        errorsList.appendChild(el);
    }
    if (!cellPattern.test(cell)){
        document.getElementById("cell").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "Cell phone number is not in valid format (xxx-xxx-xxxx).";
        errorsList.appendChild(el);
    }
    if (!emailPattern.test(email)){
        document.getElementById("email").classList.add("invalid-input");
        let el = document.createElement("li");
        el.textContent = "Email address it not in valid format";
        errorsList.appendChild(el);
    }
    formErrors.appendChild(errorsList);
    if (errorsList.children.length == 0){
        for (let input of document.querySelectorAll(".invalid-input")){
            input.classList.remove("invalid-input");
    }
        return true;
    }else {
        return false;
    }
}