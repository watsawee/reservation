function priceCalculate() {
  const eventPrices = {
    1: 91.25,
    2: 79.88,
    3: 83.12,
    4: 100
  };

  let eventId = document.getElementById("event").value;
  let ticketNum = parseInt(document.getElementById("ticknum").value.trim(), 10);

  if (!eventPrices[eventId] || isNaN(ticketNum)) return 0;

  let totalPrice = eventPrices[eventId] * ticketNum;
  return totalPrice.toFixed(2); // ให้แสดงทศนิยม 2 ตำแหน่ง
}