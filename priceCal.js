function priceCalculate() {
  let ticknum = parseInt(document.getElementById("ticknum").value.trim());
  let selectObj = document.getElementById("event");
  
  // ดึงราคาจาก value ของ option ที่เลือก (สมมติว่าใน HTML ใส่ราคาไว้ใน value)
  // หรือถ้าจะเขียน Fixed ราคาตามลำดับ Index ก็ได้ครับ
  let eventPrice = 0;
  let eventId = selectObj.selectedIndex; // ดูว่าเลือกอันที่เท่าไหร่

  // สมมติตามรูปตัวอย่าง: Alicia Keys World Tour ราคา 91.25
  if (eventId == 0) {
      eventPrice = 91.25;
  } else if (eventId == 1) {
      eventPrice = 100.00; // เปลี่ยนเป็นราคาของ Event#2
  }

  // ส่งค่าผลคูณกลับไป
  return eventPrice * ticknum;
}