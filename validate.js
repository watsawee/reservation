function checkNID() {
	let nid = document.getElementById("nid").value.trim();
	if (nid.length !== 13 || isNaN(nid)) {
	  return false;
	}
  
	return true;
  }

function checkName() {
	let fname = document.getElementById("fname").value.trim();
	let lname = document.getElementById("lname").value.trim();
  
	if (fname === "") {
	  return false;
	}
  
	if (lname === "") {
	  return false;
	}
  
	return true;
  }

  
  function checkTicketNo() {
	let num = document.getElementById("ticknum").value.trim();

	if (num === "" || isNaN(num) || num < 1 || num > 5) {
	  return false;
	}
  
	return true;
  }

function validateForm() {

	if (!checkNID()) {
	  alert("National ID must be 13 digits and numbers only!");
	  document.getElementById("nid").focus();
	  return false;
  
	} else if (!checkName()) { 
		alert("กรอกชื่อไม่ครบ");
	  	document.getElementById("nid").focus();  
	  	return false;
  
	} else if (!checkTicketNo()) {
	  alert("Number of tickets must be between 1 and 5!");
	  document.getElementById("ticknum").focus();
	  return false;
  
	} else {
	  let total = priceCalculate();
	  alert("Total price for this booking is " + total + " USD");
	  return false;
	}
  }

  function resetForm() {
	document.querySelector("form").reset();
  }