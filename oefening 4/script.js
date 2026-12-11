const multiply = (number1, number2) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(number1 * number2);
    }, 5000);
  });
};
const showMultiply = async () => {
  try {
    let resultaat = await multiply(4, 7);
    console.log(resultaat);
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
  } catch (error) {
    console.error("Er is een fout opgetreden:", error.message);
  }
};
showMultiply();
