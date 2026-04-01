function checkNID() {
	let nid = document.getElementById("nid").value.trim();
  
	// ต้องเป็นตัวเลข 13 หลัก
	if (!/^\d{13}$/.test(nid)) {
	  return false;
	}
	return true;
  }
  
  function checkTicketNo() {
	let num = document.getElementById("ticknum").value.trim();
  
	// ต้องเป็นตัวเลข และอยู่ระหว่าง 1-5
	if (isNaN(num)) {
	  return false;
	}
  
	num = parseInt(num);
	if (num < 1 || num > 5) {
	  return false;
	}
  
	return true;
  }
  
  function checkRequired() {
	let nid = document.getElementById("nid").value.trim();
	let num = document.getElementById("ticknum").value.trim();
  
	if (nid === "" || num === "") {
	  return false;
	}
	return true;
  }
  
  function validateForm() {
  
	if (!checkRequired()) {
	  alert("Please fill in all fields!");
	  return false;
	}
  
	if (!checkNID()) {
	  alert("National ID must be 13 digits and numeric only!");
	  document.getElementById("nid").focus();
	  return false;
	}
  
	if (!checkTicketNo()) {
	  alert("Number of tickets must be between 1 and 5!");
	  document.getElementById("ticknum").focus();
	  return false;
	}
  
	let total = priceCalculate();
	alert("Total price for this booking is " + total + " USD");
  
	return false; // ป้องกัน form submit (ตามโจทย์ใช้ popup)
  }