function priceCalculate() {
  // อ่านค่าจากฟอร์ม
  let event = document.getElementById("event").value;
  let tickets = parseInt(document.getElementById("ticknum").value);

  // ราคาของแต่ละ event (ตามตัวอย่าง)
  let prices = {
    "1": 91.25, // Alicia Keys
    "2": 79.88, // Justin Bieber
    "3": 83.12, // Dua Lipa
    "4": 100.00 // Lisa Blackpink
  };

  // ตรวจสอบ event ที่เลือก
  let pricePerTicket = prices[event] || 0;

  // รวมราคาตามจำนวน tickets
  let total = pricePerTicket * tickets;

  return total.toFixed(2); // ให้เป็น 2 ตำแหน่งทศนิยม
}