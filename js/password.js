const fusha = document.getElementById("password");
const checkbox = document.getElementById("shfaq-password");

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    fusha.type = "text";
  } else {
    fusha.type = "password";
  }
});
