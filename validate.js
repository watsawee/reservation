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
  
	// ต้องเป็นตัวเลข 1-5
	if (isNaN(num) || num < 1 || num > 5) {
	  return false;
	}
	return true;
  }
  
  function validateForm() {
	let nid = document.getElementById("nid").value.trim();
	let fname = document.getElementById("fname").value.trim();
	let lname = document.getElementById("lname").value.trim();
	let ticket = document.getElementById("ticknum").value.trim();
  
	let gender = document.querySelector('input[name="genderRad"]:checked');
	let collect = document.querySelector('input[name="collectRad"]:checked');
  
	// 🔴 เช็คกรอกครบทุกช่อง
	if (nid === "" || fname === "" || lname === "" || ticket === "") {
	  alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
	  return false;
	}
  
	// 🔴 เช็ค radio
	if (!gender || !collect) {
	  alert("กรุณาเลือกข้อมูลให้ครบ");
	  return false;
	}
  
	// 🔴 เช็คบัตรประชาชน
	if (!checkNID()) {
	  alert("เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก");
	  document.getElementById("nid").focus();
	  return false;
	}
  
	// 🔴 เช็คจำนวนตั๋ว
	if (!checkTicketNo()) {
	  alert("จำนวนตั๋วต้องอยู่ระหว่าง 1 ถึง 5");
	  document.getElementById("ticknum").focus();
	  return false;
	}
  
	// ✅ ผ่าน → คำนวณราคา
	let total = priceCalculate();
	alert("Total price for this booking is " + total.toFixed(2) + " USD");
  
	return false;
  }