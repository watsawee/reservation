function priceCalculate() {
  let ticknum = parseInt((document.getElementById("ticknum").value).trim());
  let selectObj = document.getElementById("event");
  let eventId = parseInt(selectObj.options[selectObj.selectedIndex].value);

  let prices = {1: 91.25, 2: 79.88, 3: 83.12, 4: 100.00};
  let pricePerTicket = prices[eventId];
  let total = (pricePerTicket * ticknum).toFixed(2);

  return total;
}
