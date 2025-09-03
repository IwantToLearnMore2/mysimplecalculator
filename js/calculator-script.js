function calculate(operator) {
  const num1 = parseFloat(document.getElementById("txtNum1").value);
  const num2 = parseFloat(document.getElementById("txtNum2").value);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Please enter valid numbers!");
    return;
  }

  let result;
  switch (operator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break;
    case '*':
      result = num1 * num2;
      break;
    case '/':
      if (num2 === 0) {
        alert("Cannot divide by zero!");
        return;
      }
      result = num1 / num2;
      break;
    default:
      result = "Invalid operation";
  }

  alert("Result: " + result);
}

function clearInputs() {
  document.getElementById("txtNum1").value = "";
  document.getElementById("txtNum2").value = "";
}
