// prints message in browser console to confirm script.js is connected
console.log("script.js is connected");

// selects registration form from HTML doc by its id
const registrationForm = document.querySelector("#registrationForm");

// selects first name input field from HTML doc by id
const firstName = document.querySelector("#firstName");

// selects last name input field from HTML doc by id
const lastName = document.querySelector("#lastName");

// selects address input field from HTML doc by id
const address = document.querySelector("#address");

// selects city input field from HTML doc by id
const city = document.querySelector("#city");

// selects state dropdown menu from HTML doc by id
const state = document.querySelector("#state");

// selects zip code input field from HTML doc by id
const zipCode = document.querySelector("#zipCode");

// selects area code input field from HTML doc by id
const areaCode = document.querySelector("#areaCode");

// selects main phone number input field from HTML doc by id
const phoneNumber = document.querySelector("#phoneNumber");

// selects email input field from HTML doc by id
const email = document.querySelector("#email");

// selects confirm email input field from HTML doc by id
const confirmEmail = document.querySelector("#confirmEmail");

// selects meal preference buttons from HTML doc by name
const mealPreferences = document.querySelectorAll("input[name='Meal Preference']");

// selects contact method checkboxes from HTML doc by name
const contactMethods = document.querySelectorAll("input[name='Contact Method']");

// selects comments text area from HTML doc by its id
const comments = document.querySelector("#comments");

// selects error message area from HTML document by id
const errorMessages = document.querySelector("#errorMessages");

// removes default first name when user clicks inside field
function clearFirstNameDefaultText() {
    
// checks if first name field still has default text
    if (firstName.value === "Enter first name") {
       
	// clears default text from first name field
        firstName.value = "";

        // removes gray default text style from first name field
        firstName.classList.remove("default-text");
    }
}

// removes default last name text when user clicks inside field
function clearLastNameDefaultText() {

    // checks if last name field still has default text
    if (lastName.value === "Enter last name") {
        
	// clears default text from last name field
        lastName.value = "";

        // removes gray default text style from last name field
        lastName.classList.remove("default-text");
    }
}

// checks if at least one meal preference selected
function isMealPreferenceSelected() {

    // checks each meal preference button
    for (let i = 0; i < mealPreferences.length; i++) {

        // checks if current button is selected
        if (mealPreferences[i].checked) {

            // returns true if meal preference selected
            return true;
        }
    }

    // returns false if no meal preference selected
    return false;
}

// counts how many contact method checkboxes are selected
function countSelectedContactMethods() {

    // creates a counter that starts at zero
    let selectedCount = 0;

    // checks each contact method checkbox
    for (let i = 0; i < contactMethods.length; i++) {

        // checks if current checkbox is selected
        if (contactMethods[i].checked) {

            // adds one to the counter when a checkbox is selected
            selectedCount++;
        }
    }

    // returns total number of selected contact methods
    return selectedCount;
}

// validates registration form when user clicks submit button
function validateForm(event) {

    // creates an empty array to store error messages
    let errors = [];

    // allows letters, spaces, hyphens, and apostrophes for name fields
    const alphaPattern = /^[A-Za-z\s'-]+$/;

    // allows letters, numbers, spaces, periods, commas, hyphens, apostrophes, and number signs for the address field
    const addressPattern = /^[A-Za-z0-9\s.,'#-]+$/;

    // requires exactly 5 numeric digits for the zip code field
    const zipPattern = /^\d{5}$/;

    // requires exactly 3 numeric digits for the area code field
    const areaCodePattern = /^\d{3}$/;

    // requires exactly 7 numeric digits for the phone number field
    const phonePattern = /^\d{7}$/;

    // checks that email follows a basic name@domain.extension format
    const emailPattern = /^[^\s@]{1,64}@[^\s@]{1,252}\.[^\s@]+$/;

    // checks if first name field is blank or still has default text
    if (firstName.value.trim() === "" || firstName.value === "Enter first name") {

        // adds a first name required error message to errors array
        errors.push("First name is required.");
    } else if (!alphaPattern.test(firstName.value.trim())) {

        // adds a first name format error message to the errors array
        errors.push("First name must contain letters only.");
    }

    // checks if last name field is blank or still has default text
    if (lastName.value.trim() === "" || lastName.value === "Enter last name") {

        // adds last name required error message to errors array
        errors.push("Last name is required.");
    } else if (!alphaPattern.test(lastName.value.trim())) {

        // adds a last name format error message to errors array
        errors.push("Last name must contain letters only.");
    }

    // checks if address field is blank
    if (address.value.trim() === "") {

        // adds an address required error message to errors array
        errors.push("Address is required.");
    } else if (!addressPattern.test(address.value.trim())) {

        // adds an address format error message to errors array
        errors.push("Address may only contain letters, numbers, spaces, and common address punctuation.");
    }

    // checks id the city field is blank
    if (city.value.trim() === "") {

        // adds a city required error message to errors array
        errors.push("City is required.");
    } else if (!alphaPattern.test(city.value.trim())) {

        // adds a city format error message to errors array
        errors.push("City must contain letters only.");
    }

    // checks if user selected a state from dropdown menu
    if (state.value === "") {

        // adds state selection error message to errors array
        errors.push("State selection is required.");
    }

    // checks if zip code field is blank
    if (zipCode.value.trim() === "") {

        // adds a zip code required error message to errors array
        errors.push("Zip code is required.");
    } else if (!zipPattern.test(zipCode.value.trim())) {

        // adds a zip code format error message to errors array
        errors.push("Zip code must be exactly 5 numeric digits.");
    }

    // checks if area code field is blank
    if (areaCode.value.trim() === "") {

        // adds area code required error message to errors array
        errors.push("Area code is required.");
    } else if (!areaCodePattern.test(areaCode.value.trim())) {

        // adds area code format error message to errors array
        errors.push("Area code must be exactly 3 numeric digits.");
    }

    // checks if main phone number field is blank
    if (phoneNumber.value.trim() === "") {

        // adds a phone number required error message to errors array
        errors.push("Phone number is required.");
    } else if (!phonePattern.test(phoneNumber.value.trim())) {

        // adds phone number format error message to errors array
        errors.push("Phone number must be exactly 7 numeric digits.");
    }

    // checks if email field is blank
    if (email.value.trim() === "") {

        // adds an email required error message to errors array
        errors.push("Email address is required.");
    } else if (!emailPattern.test(email.value.trim())) {

        // adds an email format error message to errors array
        errors.push("You have entered an invalid e-mail address.");
    }

    // checks if the confirm email field is blank
    if (confirmEmail.value.trim() === "") {

        // adds a confirm email required error message to errors array
        errors.push("Confirm email address is required.");
    } else if (email.value.trim() !== confirmEmail.value.trim()) {

        // adds an email match error message to errors array
        errors.push("Confirm email must match the email address.");
    }

    // checks if a meal preference is selected
    if (!isMealPreferenceSelected()) {

        // adds a meal preference error message to errors array
        errors.push("Please select a meal preference.");
    }

    // checks if at least two contact methods were selected
    if (countSelectedContactMethods() < 2) {

        // adds a contact method error message to errors array
        errors.push("Please select at least two contact methods.");
    }

    // checks if comments field is longer than 250 characters
    if (comments.value.length > 250) {

        // adds a comments length error message to errors array
        errors.push("Comments cannot be longer than 250 characters.");
    }

    // checks if any errors were added to errors array
    if (errors.length > 0) {

        // stops the form from submitting when errors exist
        event.preventDefault();

        // starts an unordered list for displaying errors
        let errorList = "<ul>";

        // goes through each error message in errors array
        for (let i = 0; i < errors.length; i++) {

            // adds each error message as a list item
            errorList += "<li>" + errors[i] + "</li>";
        }

        // closes the unordered list
        errorList += "</ul>";

        // places the error list inside error message area
        errorMessages.innerHTML = errorList;

        // makes the error message area visible
        errorMessages.style.display = "block";
    } else {

        // clears error message area when no errors exist
        errorMessages.innerHTML = "";

        // hides the error message area when no errors exist
        errorMessages.style.display = "none";
    }
}

// resets the form fields to blank state when user clicks reset button
function resetForm() {

    // clears the error message area
    errorMessages.innerHTML = "";

    // hides the error message area
    errorMessages.style.display = "none";

    // removes gray default text style from first name field
    firstName.classList.remove("default-text");

    // removes gray default text style from last name field
    lastName.classList.remove("default-text");
}

// waits for user to click or tab into first name field
firstName.addEventListener("focus", clearFirstNameDefaultText);

// waits for the user to click or tab into last name field
lastName.addEventListener("focus", clearLastNameDefaultText);

// runs the validateForm function when form is submitted
registrationForm.addEventListener("submit", validateForm);

// runs the resetForm function when the form is reset
registrationForm.addEventListener("reset", resetForm);