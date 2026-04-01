function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  // แก้ไข: เช็คว่าต้องมี 13 หลัก "และ" ต้องเป็นตัวเลขทั้งหมด (ใช้ isNaN เช็ค)
  if (nid.length !== 13 || isNaN(nid)) {
    return false;
  } else {
    return true;
  }
}

function checkTicketNo() {
  let num = (document.getElementById("ticknum").value).trim();
  // แก้ไข: เช็คว่าเป็นตัวเลขหรือไม่ และต้องอยู่ระหว่าง 1 ถึง 5 เท่านั้น
  let ticketCount = parseInt(num);
  if (isNaN(ticketCount) || ticketCount < 1 || ticketCount > 5) {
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