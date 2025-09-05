const mobile = 12345678910;
const pin = 1234;

document.getElementById("login_btn").addEventListener("click", function (e) {
  
  e.preventDefault()

  const mobileNumber = parseInt(document.getElementById("mobile_number").value);
  const pinNumber = parseInt(document.getElementById("pin_number").value);
  
  if (mobileNumber === mobile) {
    if (pinNumber === pin) {
      window.location.href = "./dashboard.html";
    } else {
      alert("Pin number is not matched!");
    }
  } else {
    alert("Mobile number is not matched!");
  }

});
