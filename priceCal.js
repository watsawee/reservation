function priceCalculate() {
 
  let ticknum = parseInt(document.getElementById("ticknum").value.trim());
  
  
  let selectObj = document.getElementById("event");
  let eventId = selectObj.options[selectObj.selectedIndex].value;
  
  let pricePerTicket = 0;

  
  if (eventId === "1") {
    pricePerTicket = 91.25; 
  } else if (eventId === "2") {
    pricePerTicket = 79.88; 
  } else if (eventId === "3") {
    pricePerTicket = 83.12; 
  } else if (eventId === "4") {
    pricePerTicket = 100.00; 
  }

 
  let total = pricePerTicket * ticknum;
  
  
  return total.toFixed(2);
}