function checkNID() {
	let nid = (document.getElementById("nid").value).trim();
	// เช็คความยาว 13 ตัวอักษร และต้องเป็นตัวเลขทั้งหมด
	if (nid.length != 13 || isNaN(nid)) {
	  return false;
	} else {
	  return true;
	}
  }
  function checkTicketNo() {
	let num = (document.getElementById("ticknum").value).trim();
	// เช็คว่าเป็นตัวเลข และอยู่ระหว่าง 1 ถึง 5
	if (isNaN(num) || num < 1 || num > 5 || num === "") {
	  return false;
	} else {
	  return true;
	}
  }

function validateForm(){
	if(!checkNID()){
	  alert("Invalid value for National ID!");
	  document.getElementById("nid").focus();
	  return false;
	}else{
		if(!checkTicketNo()){
		  alert("Invalid value for No.of tickets!!");
		  document.getElementById("ticknum").focus();
		  return false;
		}else{
			total = priceCalculate();
			alert("Total price for this booking is "+total+" USD");
			return false;
		}
	}
}