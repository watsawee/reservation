function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if (nid.length != 13) {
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

function validateForm() {
    let ticknum = document.getElementById("ticknum").value;
    
    let eventSelect = document.getElementById("event").value;
    let price = 0;
    
    if(eventSelect == "1") price = 91.25;
    else if(eventSelect == "2") price = 79.88;
    else if(eventSelect == "3") price = 83.12;
    else if(eventSelect == "4") price = 100.00;

    let total = ticknum * price;
    
    alert("การจองสำเร็จ!\nจำนวนตั๋ว: " + ticknum + " ใบ\nยอดรวมที่ต้องชำระ: " + total.toFixed(2) + " USD");
    
    return false; 
}