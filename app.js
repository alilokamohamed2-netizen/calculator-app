let currentInput = '0';
let previousInput = '';
let operator = null;

const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');

function updateDisplay() {
  currentDisplay.innerText = currentInput;
  previousDisplay.innerText = operator ? `${previousInput} ${operator}` : '';
}

function appendNumber(num) {
  if (num === '.' && currentInput.includes('.')) return;
  if (currentInput === '0' && num !== '.') {
    currentInput = num;
  } else {
    currentInput += num;
  }
  updateDisplay();
}

function appendOperator(op) {
  if (operator !== null) calculate();
  previousInput = currentInput;
  operator = op;
  currentInput = '0';
  updateDisplay();
}

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  updateDisplay();
}

function deleteLast() {
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
  updateDisplay();
}

function calculate() {
  if (operator === null || previousInput === '') return;
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  let result = 0;

  if (operator === '+') result = prev + curr;
  else if (operator === '-') result = prev - curr;
  else if (operator === '*') result = prev * curr;
  else if (operator === '/') result = curr === 0 ? 'خطأ' : prev / curr;
  else if (operator === '%') result = prev % curr;

  currentInput = String(result);
  operator = null;
  previousInput = '';
  updateDisplay();
}