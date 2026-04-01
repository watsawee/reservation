function priceCalculate() {
  let ticknum = document.getElementById("ticknum").value.trim();
  let selectObj = document.getElementById("event");
  let eventId = parseInt(selectObj.options[selectObj.selectedIndex].value);

  ticknum = parseInt(ticknum);

  if (isNaN(ticknum) || ticknum <= 0) {
    return 0;
  }

  let pricePerTicket = 0;

  switch (eventId) {
    case 1:
      pricePerTicket = 91.25;
      break;
    case 2:
      pricePerTicket = 79.88;
      break;
    case 3:
      pricePerTicket = 83.12;
      break;
    case 4:
      pricePerTicket = 100;
      break;
  }

  let total = pricePerTicket * ticknum;

  return total.toFixed(2);
}