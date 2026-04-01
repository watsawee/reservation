function priceCalculate() {
  // ดึงจำนวนตั๋ว
  let ticknum = parseInt(document.getElementById("ticknum").value.trim());

  // ดึงประเภท event
  let selectObj = document.getElementById("event");
  let eventId = parseInt(selectObj.options[selectObj.selectedIndex].value);

  // ราคาต่อใบตาม event
  let pricePerTicket = 0;
  switch(eventId) {
    case 1:
      pricePerTicket = 100;
      break;
    case 2:
      pricePerTicket = 150;
      break;
    case 3:
      pricePerTicket = 200;
      break;
    default:
      pricePerTicket = 100; // ราคามาตรฐาน
  }

  // คืนค่าราคารวม
  return ticknum * pricePerTicket;
}


