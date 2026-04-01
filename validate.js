function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if (nid.length != 13 || isNaN(nid)){
    return false;
  } else {
	return true;
  }
}

function checkTicketNo() {
  let num = (document.getElementById("ticknum").value).trim();
  if (isNaN(num) || num === "" || parseInt(num) < 1 || parseInt(num) > 5) {
    return false;
  } else {
	return true;
  }
}

function validateForm(){
   
    let nid = document.getElementById("nid").value.trim();
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let ticknum = document.getElementById("ticknum").value.trim();
    

    let genderM = document.getElementById("gender1").checked;
    let genderF = document.getElementById("gender2").checked;

    if (nid === "" || fname === "" || lname === "" || ticknum === "") {
        alert("Please fill in all required fields!");
        return false;
    }

   
    if(!checkNID()){
      alert("Invalid value for National ID! (Must be 13 digits and numbers only)");
      document.getElementById("nid").focus();
      return false;
    }

    
    if(!checkTicketNo()){
      alert("Invalid value for No.of tickets! (Must be 1-5)");
      document.getElementById("ticknum").focus();
      return false;
    }

   
    let total = priceCalculate();
    alert("Total price for this booking is " + total + " USD");
    return false; 
}S