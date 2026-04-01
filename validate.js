function checkNID() {
	let nid = (document.getElementById("nid").value).trim();
	if (nid.length !== 13) return false;
	// ตรวจสอบว่าเป็นตัวเลขทั้งหมด
	if (!/^\d{13}$/.test(nid)) return false;
	return true;
  }
  
  function checkTicketNo() {
	let num = (document.getElementById("ticknum").value).trim();
	if (!/^[1-5]$/.test(num)) return false; // 1 ถึง 5 เท่านั้น
	return true;
  }
  
  function validateForm() {
	if (!checkNID()) {
	  alert("Invalid value for National ID! Must be 13 digits.");
	  document.getElementById("nid").focus();
	  return false;
	}
	if (!checkTicketNo()) {
	  alert("Invalid value for Number of tickets! Must be between 1 and 5.");
	  document.getElementById("ticknum").focus();
	  return false;
	}
	// ถ้า validation ผ่าน ให้คำนวณราคาแล้วโชว์ popup
	const total = priceCalculate();
	alert("Total price for this booking is " + total + " USD");
	return false; // ป้องกัน form submit จริง (ตามที่โจทย์ต้องการ)
  }