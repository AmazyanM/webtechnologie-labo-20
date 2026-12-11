const multiply = (number1, number2) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(number1 * number2);
    }, 5000);
  });
};
const showMultiply = async () => {
  try {
    const resultaat = await multiply(4, 7);
    console.log(resultaat);
    const resultaat1 = await multiply(resultaat, 2);
    console.log(resultaat1);
    const resultaat2 = await multiply(resultaat1, 2);
    console.log(resultaat2);
    const resultaat3 = await multiply(resultaat2, 2);
    console.log(resultaat3);
    const resultaat4 = await multiply(resultaat3, 2);
    console.log(resultaat4);
    const resultaat5 = await multiply(resultaat4, 2);
    console.log(resultaat5);
  } catch (error) {
    console.error("Er is een fout opgetreden:", error.message);
  }
};
showMultiply();
