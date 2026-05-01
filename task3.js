async function calculate(a, b) {
  console.log("Завантаження калькулятора...");

  try {
    const module = await import("./calculator.js");
    const calculator = module.default;

    let addResult = calculator.add(a, b);
    let subtractResult = calculator.subtract(a, b);
    let multiplyResult = calculator.multiply(a, b);
    let divideResult = calculator.divide(a, b).toFixed(2);

    console.log(a + " + " + b + " = " + addResult);
    console.log(a + " - " + b + " = " + subtractResult);
    console.log(a + " * " + b + " = " + multiplyResult);
    console.log(a + " / " + b + " = " + divideResult);
  } catch (error) {
    console.log("Помилка: " + error.message);
  }
}

async function main() {
  await calculate(10, 3);
  console.log("---");
  await calculate(10, 0);
}

main();