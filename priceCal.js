function priceCalculate() {
  let event = document.getElementById("event").value;
  let num = parseInt(document.getElementById("ticknum").value);

  let price = 0;

  if (event == "1") price = 91.25;
  else if (event == "2") price = 79.88;
  else if (event == "3") price = 83.12;
  else if (event == "4") price = 100;

  return price * num;
}