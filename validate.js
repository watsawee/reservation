function checkRequired() {
  let nid = document.getElementById("nid").value.trim();
  let fname = document.getElementById("fname").value.trim();
  let lname = document.getElementById("lname").value.trim();
  let ticknum = document.getElementById("ticknum").value.trim();

  if (nid === "" || fname === "" || lname === "" || ticknum === "") {
    return false;
  }
  return true;
}

function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if (!/^\d{13}$/.test(nid)) {
    return false;
  } else {
	return true;
  }
}

function checkTicketNo() {
  let num = (document.getElementById("ticknum").value).trim();
  if (isNaN(num) || num < 1 || num > 5) {
    return false;
  } else {
	return true;
  }
}


	function resetForm() {
  document.getElementById("nid").value = "";
  document.getElementById("fname").value = "";
  document.getElementById("lname").value = "";
  document.getElementById("ticknum").value = "";
}

function validateForm(){

  if(!checkRequired()){
    alert("Please fill all fields!");
    return false;
  }

  if(!checkNID()){
    alert("National ID must be 13 digits!");
    document.getElementById("nid").focus();
    return false;
  }

  if(!checkTicketNo()){
    alert("Tickets must be between 1 and 5!");
    document.getElementById("ticknum").focus();
    return false;
  }

function priceCalculate() {
  let ticknum = parseInt(document.getElementById("ticknum").value);
  let eventId = parseInt(document.getElementById("event").value);

  let price = 0;

  if (eventId === 1) price = 91.25;
  else if (eventId === 2) price = 79.88;
  else if (eventId === 3) price = 83.12;
  else if (eventId === 4) price = 100;

  return ticknum * price;
}

  let total = priceCalculate();
  alert("Total price for this booking is " + total + " USD");

  return false;
}
		
	
