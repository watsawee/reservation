function validateForm() {

    let nid = document.getElementById("nid").value.trim();
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let ticknum = document.getElementById("ticknum").value.trim();

    // เช็คกรอกครบ
    if (nid === "" || fname === "" || lname === "" || ticknum === "") {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
        return false;
    }

    // National ID ต้อง 13 หลัก ตัวเลขเท่านั้น
    if (!/^\d{13}$/.test(nid)) {
        alert("National ID ต้องเป็นตัวเลข 13 หลัก");
        return false;
    }

    // จำนวนตั๋ว 1-5
    let num = parseInt(ticknum);
    if (isNaN(num) || num < 1 || num > 5) {
        alert("จำนวนตั๋วต้องอยู่ระหว่าง 1 ถึง 5");
        return false;
    }

    calculatePrice();
    return false;
}