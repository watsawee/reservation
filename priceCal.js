function priceCalculate() {
  let ticknum = parseInt(document.getElementById("ticknum").value);
  let selectObj = document.getElementById("event");
  let pricePerTicket = parseFloat(selectObj.options[selectObj.selectedIndex].value);
  
  return (pricePerTicket * ticknum).toFixed(2);
}


