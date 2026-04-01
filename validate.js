function checkNID() {
    let nid = (document.getElementById("nid").value).trim();
    let isNum = /^\d+$/.test(nid); 
    if (nid.length != 13 || !isNum) {
      return false;
    } else {
      return true;
    }
  }
 
  function checkTicketNo() {
    let num = (document.getElementById("ticknum").value).trim();
    let ticketCount = parseInt(num);
    if (isNaN(num) || ticketCount < 1 || ticketCount > 5) {
      return false;
    } else {
      return true;
    }
  }
 
  function validateForm(){
      if(!checkNID()){
        alert("Invalid value for National ID! Must be 13 digits and numbers only.");
        document.getElementById("nid").focus();
        return false;
      }else{
          if(!checkTicketNo()){
            alert("Invalid value for No.of tickets! You can only book 1-5 tickets.");
            document.getElementById("ticknum").focus();
            return false;
          }else{
              total = priceCalculate();
              alert("Total price for this booking is "+total+" USD");
              return false; 
          }
      }
  }