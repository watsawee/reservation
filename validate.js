function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if (nid.length != 13) {
    return false;
  }
  if (isNaN(nid)) {
    return false;
  }
  return true;
}

function checkTicketNo() {
  let num = (document.getElementById("ticknum").value).trim();
  if (num === "") {
    return false;
  }
  if (isNaN(num)) {
    return false;
  }
  let numInt = parseInt(num);
  if (numInt < 1 || numInt > 5) {
    return false;
  }
  return true;
}

function validateForm(){
  let nid = (document.getElementById("nid").value).trim();
  let fname = (document.getElementById("fname").value).trim();
  let lname = (document.getElementById("lname").value).trim();
  let ticknum = (document.getElementById("ticknum").value).trim();

  if (nid === "") {
    alert("Please fill in National ID!");
    document.getElementById("nid").focus();
    return false;
  }
  if (!checkNID()) {
    alert("Invalid value for National ID! Must be 13 digits (numbers only).");
    document.getElementById("nid").focus();
    return false;
  }
  if (fname === "") {
    alert("Please fill in First Name!");
    document.getElementById("fname").focus();
    return false;
  }
  if (lname === "") {
    alert("Please fill in Last Name!");
    document.getElementById("lname").focus();
    return false;
  }
  if (ticknum === "") {
    alert("Please fill in Number of tickets!");
    document.getElementById("ticknum").focus();
    return false;
  }
  if (!checkTicketNo()) {
    alert("Invalid value for No. of tickets! Must be a number between 1 and 5.");
    document.getElementById("ticknum").focus();
    return false;
  }

  let total = priceCalculate();
  alert("Total price for this booking is " + total + " USD");
  return false;
}