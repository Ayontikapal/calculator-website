const buttons=document.querySelectorAll(".buttons input");
const output = document.querySelector(".display input");
let isError = false;
function calc(e){
    const btnValue = e.target.value;

    if (btnValue === "AC") {
      output.value = "";
      isError = false;
    } 
    else if (btnValue === "DE") {
      if (isError) {
        return;
      } else {
        output.value = output.value.slice(0, -1);
      }
    } 
    else if (btnValue === "=") {
      try {
        output.value = eval(output.value);
      } catch (err) {
        isError = true;
        output.value = "Expression Error";
      }
    } 
    else {
      if (isError) {
        return;
      } else {
        output.value += btnValue;
      }
    }
  }
buttons.forEach((button) => {
  button.addEventListener("click", calc)
});

document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    output.value += key;
  } 
  else if (key === "Enter"||key==="=") {
    try {
      output.value = eval(output.value);
    } catch {
      isError = true;
      output.value = "Expression Error";
    }
  } 
  else if (key === "Backspace") {
    output.value = output.value.slice(0, -1);
  } 
  else if (key === "Escape") {
    output.value = "";
    isError = false;
  }
});
