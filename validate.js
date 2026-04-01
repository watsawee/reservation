function checkNID() {
	let nid = (document.getElementById("nid").value).trim();
	
	if (nid.length != 13 || isNaN(nid)) { 
	  return false;
	} else {
	  return true;
	}
  }

function checkTicketNo() {
  let num = (document.getElementById("ticknum").value).trim();
  if (isNaN(num)) {
    return false;
  } else {
	return true;
  }
}

function validateForm(){
    // บรรทัดที่ 21-28: ดึงค่าและเช็คว่าห้ามว่างทุก Field
    let nid = document.getElementById("nid").value.trim();
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let ticknum = document.getElementById("ticknum").value.trim();

    if (nid === "" || fname === "" || lname === "" || ticknum === "") {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
        return false;
    }
	if(!checkNID()){
		alert("Invalid value for National ID! (Must be 13 digits and numbers only)");
		document.getElementById("nid").focus();
		return false;
	  }else{
		if(!checkTicketNo()){
			alert("Invalid value for No.of tickets!! (Must be 1-5 tickets)");
			document.getElementById("ticknum").focus();
			return false;
		  }else{
			let total = priceCalculate(); 
    alert("Total price for this booking is " + total + " USD"); // แสดงผลลัพธ์ราคาสุทธิ
    return false; 
  }
}
	  }
	
