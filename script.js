const resultEl = document.getElementById("result");
const lengthEl = document.getElementById("length");
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const clipboardBtn = document.getElementById("clipboard");

const randomFunc = {
  lower: () => String.fromCharCode(Math.floor(Math.random() * 26) + 97),
  upper: () => String.fromCharCode(Math.floor(Math.random() * 26) + 65),
  number: () => String.fromCharCode(Math.floor(Math.random() * 10) + 48),
  symbol: () => "!@#$%^&*(){}[]=<>/,.?"[Math.floor(Math.random() * 20)],
};

generateBtn.addEventListener("click", () => {
  const length = +lengthEl.value;
  const hasLower = lowercaseEl.checked;
  const hasUpper = uppercaseEl.checked;
  const hasNumber = numbersEl.checked;
  const hasSymbol = symbolsEl.checked;

  resultEl.textContent = generatePassword(
    hasLower,
    hasUpper,
    hasNumber,
    hasSymbol,
    length
  );
});

clipboardBtn.addEventListener("click", async () => {
  const password = resultEl.textContent;
  if (!password) return;

  await navigator.clipboard.writeText(password);
  alert("Password copied to clipboard!");
});

function generatePassword(lower, upper, number, symbol, length) {
  let generatedPassword = "";
  const typesArr = [{ lower }, { upper }, { number }, { symbol }]
    .filter(item => Object.values(item)[0]);

  if (typesArr.length === 0) return "";

  for (let i = 0; i < length; i++) {
    const type = typesArr[Math.floor(Math.random() * typesArr.length)];
    const funcName = Object.keys(type)[0];
    generatedPassword += randomFunc[funcName]();
  }

  return generatedPassword;
}
