function priceCalculate() {
 let ticknum = parseInt(document.getElementById("ticknum").value);
  let selectObj = document.getElementById("event");
  let eventValue = selectObj.options[selectObj.selectedIndex].value;
  let prices = { "1": 91.25, "2": 79.88, "3": 83.12, "4": 100.00 }; 
  return (ticknum * prices[eventValue]).toFixed(2); 
}


