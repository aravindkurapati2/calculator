let display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    let value = btn.textContent;
    if (value === "AC") {
      display.value = "";
    } else if (value === "X") {
      display.value = display.value.slice(0, -1);
    } else if (value === "=") {
      try {
        display.value = eval(display.value
          .replace("÷", "/")
          .replace("×", "*")
          .replace("−", "-"));
      } catch {
        display.value = "Error";
      }
    } else {
      display.value += value;
    }
  });
});
