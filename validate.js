function checkNID() {
  let nid = document.getElementById("nid").value.trim();
 
 
  if (!/^[0-9]{13}$/.test(nid)) {
    return false;
  }
  return true;
}
 
function checkTicketNo() {
  let num = document.getElementById("ticknum").value.trim();
 
  if (!/^[0-9]+$/.test(num)) {
    return false;
  }
 
  num = parseInt(num);
 
 
  if (num < 1 || num > 5) {
    return false;
  }
 
  return true;
}
 
function validateForm() {
  let nid = document.getElementById("nid").value.trim();
  let fname = document.getElementById("fname").value.trim();
  let lname = document.getElementById("lname").value.trim();
  let ticknum = document.getElementById("ticknum").value.trim();
 
 
  if (nid === "" || fname === "" || lname === "" || ticknum === "") {
    alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
    return false;
  }
 
  if (!checkNID()) {
    alert("National ID ต้องเป็นตัวเลข 13 หลัก");
    document.getElementById("nid").focus();
    return false;
  }
 
  if (!checkTicketNo()) {
    alert("จำนวนตั๋วต้องเป็นตัวเลข และอยู่ระหว่าง 1-5");
    document.getElementById("ticknum").focus();
    return false;
  }
 
  let total = priceCalculate();
 
  alert("Total price for this booking is " + total.toFixed(2) + " USD");
 
  return false;
}