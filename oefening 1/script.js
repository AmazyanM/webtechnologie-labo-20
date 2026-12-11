const multiply = (number1, number2) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(number1 * number2);
    }, 2000);
  });
};

console.log("Zonder await:", multiply(4, 7));
console.log("Met await:", await multiply(4, 7));
// met await is 28 eruitgekomen na 2 seconden. zonder await is er niets uitgekomen, ook niet na het wachten.
async function showNumber() {
  console.log(await multiply(4, 7));
}
showNumber();
