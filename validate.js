function validateForm() {
  let nid = document.getElementById("nid").value.trim();
  let fname = document.getElementById("fname").value.trim();
  let lname = document.getElementById("lname").value.trim();
  let tickets = document.getElementById("ticknum").value.trim();

  if (nid === "" || fname === "" || lname === "" || tickets === "") {
    alert("All fields are required!");
    return false;
  }

  if (nid.length !== 13 || isNaN(nid)) {
    alert("National ID must be 13 digits!");
    document.getElementById("nid").focus();
    return false;
  }

  tickets = parseInt(tickets);
  if (isNaN(tickets) || tickets < 1 || tickets > 5) {
    alert("Number of tickets must be between 1 and 5!");
    document.getElementById("ticknum").focus();
    return false;
  }

  let total = priceCalculate();
  alert("Total price for this booking is " + total + " USD");

  return true;
}