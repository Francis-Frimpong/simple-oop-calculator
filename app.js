class Calculator {
  constructor(displayElement) {
    this.displayElement = displayElement;
  }

  getNumbers() {
    let numberBtn = document.querySelectorAll(".numberBtn");
    numberBtn.forEach((button) => {
      button.addEventListener("click", () => {
        this.displayElement.value += button.textContent;
      });
    });
  }

  getOperator() {
    let operatorBtn = document.querySelectorAll(".operator");
    operatorBtn.forEach((button) => {
      button.addEventListener("click", () => {
        this.displayElement.value += button.textContent;
      });
    });
  }

  calculate() {
    const calc = this.displayElement.value;

    this.displayElement.value = eval(calc);
  }

  clear() {
    this.displayElement.value = "";
  }
}

const displayElement = document.getElementById("display");
// console.log(displayElement);
const calculator = new Calculator(displayElement);
calculator.getNumbers();
calculator.getOperator();

document
  .getElementById("calculate")
  .addEventListener("click", () => calculator.calculate());
document
  .getElementById("clearField")
  .addEventListener("click", () => calculator.clear());
