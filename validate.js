function validateForm(){

	let nid = document.getElementById("nid").value.trim();
	let fname = document.getElementById("fname").value.trim();
	let lname = document.getElementById("lname").value.trim();
	let tickets = document.getElementById("ticknum").value.trim();
	let event = document.getElementById("event").value;
  
	let gender = document.querySelector('input[name="genderRad"]:checked');
	let collect = document.querySelector('input[name="collectRad"]:checked');
  
	// ✅ 1. check empty fields
	if (!nid || !fname || !lname || !tickets || !event || !gender || !collect) {
	  alert("Please fill all fields!");
	  return false;
	}
  
	// ✅ 2. National ID = 13 digits only
	if (!/^[0-9]{13}$/.test(nid)) {
	  alert("National ID must be 13 digits (numbers only)");
	  document.getElementById("nid").focus();
	  return false;
	}
  
	// ✅ 3. Ticket must be number 1–5
	let ticketNum = parseInt(tickets);
  
	if (isNaN(ticketNum) || ticketNum < 1 || ticketNum > 5) {
	  alert("Number of tickets must be between 1 and 5");
	  document.getElementById("ticknum").focus();
	  return false;
	}
  
	// ✅ 4. calculate price + popup
	let total = priceCalculate();
	alert("Total price for this booking is " + total + " USD");
  
	return false; // กัน form submit
  }