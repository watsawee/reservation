function checkNID() {

  let nid = document.getElementById("nid").value.trim();

  return /^\d{13}$/.test(nid);

}
 
function checkTicketNo() {

  let num = document.getElementById("ticknum").value.trim();

  let n = parseInt(num);

  return !isNaN(n) && n >= 1 && n <= 5;

}
 
function checkEmpty() {

  return (

    document.getElementById("nid").value.trim() !== "" &&

    document.getElementById("fname").value.trim() !== "" &&

    document.getElementById("lname").value.trim() !== "" &&

    document.getElementById("ticknum").value.trim() !== ""

  );

}
 
function validateForm(){

  if(!checkEmpty()){

    alert("Please fill all fields!");

    return false;

  }
 
  if(!checkNID()){

    alert("National ID must be 13 digits!");

    document.getElementById("nid").focus();

    return false;

  }
 
  if(!checkTicketNo()){

    alert("Tickets must be between 1 - 5!");

    document.getElementById("ticknum").focus();

    return false;

  }
 
  let total = priceCalculate();

  alert("Total price: " + total + " USD");

  return false;

}
 