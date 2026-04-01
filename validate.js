function checkNID() {
	let nid = document.getElementById("nid").value.trim();
	return /^\d{13}$/.test(nid);
  }
  
  function checkTicketNo() {
	let num = document.getElementById("ticknum").value.trim();
	if (isNaN(num)) return false;
	num = parseInt(num);
	return num >= 1 && num <= 5;
  }
  
  function checkRequired() {
	let nid = document.getElementById("nid").value.trim();
	let num = document.getElementById("ticknum").value.trim();
	return nid !== "" && num !== "";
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
  
	// คำนวณราคารวม
	let total = priceCalculate();
  
	// เก็บข้อมูล booking
	let eventSelect = document.getElementById("event");
	let eventName = eventSelect.options[eventSelect.selectedIndex].text;
	let tickNum = document.getElementById("ticknum").value;
  
	sessionStorage.setItem("eventName", eventName);
	sessionStorage.setItem("tickets", tickNum);
	sessionStorage.setItem("totalPrice", total);
  
	// เติมเนื้อหา modal
	const modalBody = document.querySelector("#bookingModal .modal-body");
	modalBody.innerHTML = `
	  <p>Your booking has been successfully registered!</p>
	  <p><strong>Event:</strong> ${eventName}</p>
	  <p><strong>Number of tickets:</strong> ${tickNum}</p>
	  <p><strong>Total price:</strong> ${total} USD</p>
	  <img src="e226aebb-1ae4-471e-b4b8-38317f65859b.jpg" class="img-fluid" alt="Booking Image">
	`;
  
	// แสดง modal
	const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
	bookingModal.show();
  
	return false; // ป้องกัน form submit
  }