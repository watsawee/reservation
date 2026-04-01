function priceCalculate() {
  let ticknum = parseInt((document.getElementById("ticknum").value).trim()); 
  let selectObj = document.getElementById("event");
  let eventId = parseInt(selectObj.options[selectObj.selectedIndex].value); 
  let price = 0;

  // กำหนดราคาต่อใบตามที่ระบุในหน้า Ticket Booking
  if (eventId === 1) price = 91.25;
  else if (eventId === 2) price = 79.88;
  else if (eventId === 3) price = 83.12;
  else if (eventId === 4) price = 100.00;

  // คำนวณราคาทั้งหมด (ราคา x จำนวนตั๋ว)
  let total = price * ticknum;
  return total.toFixed(2); 
}

