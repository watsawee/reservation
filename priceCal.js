function calculatePrice() {

  let event = document.getElementById("event").value;
  let ticknum = parseInt(document.getElementById("ticknum").value);

  let price = 0;
  let eventName = "";

  switch(event) {
      case "1":
          price = 91.25;
          eventName = "Alicia Keys World Tour";
          break;
      case "2":
          price = 79.88;
          eventName = "Justin Bieber Justice World Tour";
          break;
      case "3":
          price = 83.12;
          eventName = "Dua Lipa Future Nostalgia Tour";
          break;
      case "4":
          price = 100;
          eventName = "Lisa Blackpink Live";
          break;
  }

  let total = price * ticknum;

  alert(
      "Booking Successful!\n\n" +
      "Event: " + eventName + "\n" +
      "Tickets: " + ticknum + "\n" +
      "Total Price: " + total.toFixed(2) + " USD"
  );
}