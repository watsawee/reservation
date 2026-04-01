 ticknum = parseInt(ticknum);

  let price = 0;

  switch (eventId) {
    case 1: price = 91.25; break;
    case 2: price = 79.88; break;
    case 3: price = 83.12; break;
    case 4: price = 100; break;
    default: price = 0;
  }

  let total = price * ticknum;

  alert("Booking successful!\nTotal price: " + total.toFixed(2) + " USD");

  return total;


