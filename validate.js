function checkNID() {
	let nid = (document.getElementById("nid").value).trim();
	// แก้ไข: ต้องยาว 13 หลัก "และ" ต้องเป็นตัวเลขทั้งหมด (isNaN จะคืนค่า true ถ้าไม่ใช่ตัวเลข)
	if (nid.length !== 13 || isNaN(nid) || nid === "") {
	  return false;
	} else {
	  return true;
	}
  }
  
  function checkTicketNo() {
	let num = (document.getElementById("ticknum").value).trim();
	// แก้ไข: ต้องเป็นตัวเลข "และ" อยู่ระหว่าง 1 ถึง 5
	if (isNaN(num) || num === "" || num < 1 || num > 5) {
	  return false;
	} else {
	  return true;
	}
  }
  
  function validateForm(){
	  // เช็คช่องว่างอื่นๆ เพิ่มเติม (First Name, Last Name)
	  let fname = document.getElementById("fname").value.trim();
	  let lname = document.getElementById("lname").value.trim();
	  
	  if (fname === "" || lname === "") {
		  alert("Please fill in all required fields (Name)");
		  return false;
	  }
  
	  if(!checkNID()){
		alert("National ID must be 13 digits and numbers only!");
		document.getElementById("nid").focus();
		return false;
	  } else if(!checkTicketNo()){
		alert("You can book between 1 to 5 tickets only!");
		document.getElementById("ticknum").focus();
		return false;
	  } else {
		// ถ้าผ่านหมดให้คำนวณราคา
		let total = priceCalculate(); 
		alert("Total price for this booking is " + total + " USD");
		return true; // เปลี่ยนเป็น true เพื่อให้ Form Submit ได้ (หรือตามโจทย์ต้องการ)
	  }
  }