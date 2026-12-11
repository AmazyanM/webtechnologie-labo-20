const multiply = (number1, number2) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(number1 * number2);
    }, 2000);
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
    throw new Error("Error-test");
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
  } catch (error) {
    console.error("Er is een fout opgetreden:", error.message);
  }
};
showMultiply();
// na de error stopt de code direct, maar omdat ik er een trycatch op heb gezet gaat het door naar de catch en crasht de pagina niet. in de crash staat dan een error boodschap.
