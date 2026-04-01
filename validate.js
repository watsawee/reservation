function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if (nid.length != 13) {
    return false;
  } for (let i = 0; i < nid.length; i++) {
    if (nid[i] < '0' || nid[i] > '9') {
      return false;
    }
  }

  return true;
}


function checkTicketNo() {
  let num = parseInt((document.getElementById("ticknum").value).trim());
  return !isNaN(num) && num >= 1 && num <= 5; 
}


function validateForm(){
	let nid = document.getElementById("nid").value.trim();
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let ticknum = document.getElementById("ticknum").value.trim();
   if (nid === "" || fname === "" || lname === "" || ticknum === "") {
        alert("User จำเป็นต้องกรอกข้อมูลในทุก Fields บนหน้า Tickets booking form"); 
        return false; 
    }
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