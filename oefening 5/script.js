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
    throw new Error("Foutboodschap");
    resultaat = await multiply(resultaat, 2);
    console.log(resultaat);
  } catch (fout) {
    console.fout("Er is een fout opgetreden:", fout.message);
  }
};
showMultiply();
