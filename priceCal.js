function priceCalculate() {
  let ticknum = parseInt(document.getElementById("ticknum").value);
  let eventId = parseInt(document.getElementById("event").value);

  let prices = [0, 91.25, 79.88, 83.12, 100];

  return (prices[eventId] * ticknum).toFixed(2);
}