/*
		Your Name: <Zulema Sotelo>
		Last Modified Date: <06/22/2026>
		File: event_registration.js
		File Description: <Enter a brief paragraph to describe the purpose of this file>
*/

// Set the minimum and maximum number of tickets able to be purchased
var minTickets = 1;
var maxTickets = 3;
// Set variables for the ticket cost
var costPerTicket = 5.00;
var ticketSurcharge = 0.50;

/*** YOUR CODE STARTS BELOW HERE ***/

// COUNTDOWN TIMER

// Set number of seconds user has to complete transaction
var timeLeft = 600;

//Timer that runs every second
var timer = setInterval(function () {

	//calculates minutes and seconds remaining
	var minutes = Math.floor(timeLeft / 60);
	var seconds = timeLeft % 60;

	//Adds a 0 before seconds less than 10 so the format look correct
	if (seconds < 10) {
		seconds = "0" + seconds;
	}

	//Display updated time on page
	document.getElementById("timer").innerHTML = minutes + ":" + seconds;

	// Check if timer expired
	if (timeLeft <= 0) {
		
		//stops timer from running
		clearInterval(timer);

		//Alerts user the transaction expired
		alert("Time has expired. Please try again if you still want to purchase tickets.");

		// Reloads the same page
		location.href = location.href;
	
	}

	// subtract 1 second from remaining time
	timeLeft--;

}, 1000);

// changes background color depending on whether theres an error
function changeFieldColor(fieldId, errorOccurred) {

	// changes field background to pink if error occurs
	if (errorOccurred) {
		document.getElementById(fieldId).style.backgroundColor = "#ffd6d6";
	}

	//changes field background color back to gray if no error
	else {
		document.getElementById(fieldId).style.backgroundColor = "#efefef";
	}
}

// COST CALCULATOR

//Calculates total ticket cost and validates # of tickets
function calculateTotal() {
	
	//# of tickets entered by user
	var tickets = document.getElementById("numTickets").value;

	//message are for ticket errors
	var msgTickets = document.getElementById("msgTickets");

	// get contact info
	var contactInformation = document.getElementById("contactInformation");

	//calculates total cost of each ticket plus surcharge
	var totalPerTicket = costPerTicket + ticketSurcharge;

	//checks ticket entry isnt a number, less than 1, more than 3, or empty
	if (isNaN(tickets) || tickets < minTickets || tickets > maxTickets || tickets === "") {

		//Displays error message beside ticket field
		msgTickets.innerHTML = "You may only purchase up to 3 tickets.";

		//changes ticket field background color to show error
		changeFieldColor("numTickets", true);

		//resets cost to 0
		document.getElementById("totalCost").value = "$0.00";

		//Hides contact information section
		contactInformation.style.display = "none";
	}

	//calculate and display total if ticket entry is valid
	else {

		//Clear ticket error message
		msgTickets.innerHTML = "";

		//Changes ticket field background to normal
		changeFieldColor("numTickets", false);

		//calculates total cost
		var totalCost = tickets * totalPerTicket;

		//Display total cost with $ sign and 2 decimal places
		document.getElementById("totalCost").value = "$" + totalCost.toFixed(2);

		//Shows contact information section
		contactInformation.style.display = "block";
	}
}


//validates contact information and completes purchase
function completePurchase() {

	//set error counter to track if fields are valid
	var errors = 0;

	//get values entered by user
	var name = document.getElementById("name").value;
	var email = document.getElementById("email").value;

	//gets total cost
	var totalCost = document.getElementById("totalCost").value;

	//checks if name field is empty
	if (name === "") {

		//Displays an error message next to name field
		document.getElementById("msgname").innerHTML = "Enter your name";

		//change name field background color 
		changeFieldColor("name", true);

		//Adds 1 to error counter
		errors++;
	}

	//Clears error message if name field isnt empty
	else {

		//clear name error message
		document.getElementById("msgname").innerHTML = "";

		//changes name field background to normal
		changeFieldColor("name", false);

	}

	//checks if email field is empty
	if (email === "") {

		//Displays error message next to email field
		document.getElementById("msgemail").innerHTML = "Enter your email address";

		//Changes email field background color to show error
		changeFieldColor("email", true);

		//add 1 to error counter
		errors++;
	}

	//clear error message if email field isnt empty
	else {

		//clear email error message
		document.getElementById("msgemail").innerHTML = "";

		//change email field nackground to normal
		changeFieldColor("email", false);

	}

	//complete purchase if theres no errors
	if (errors === 0) {

		//stops countdown timer
		clearInterval(timer);

		//Thanks user and shows purchase amount
		alert("Thanks for your purchase!\nYour total cost is " + totalCost + ".\nPlease allow 24 hours for electronic delivery.");
	}
}