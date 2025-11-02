const resultInput = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0'; // Поточне число, що вводиться
let operator = null;    // Поточний оператор
let previousInput = null; // Результат попередньої операції
let waitingForNewInput = false; // Чи очікується нове введення після оператора

// Функція для оновлення дисплея
function updateDisplay() {
   resultInput.value = currentInput;
}

// Функція для обробки введення чисел
function inputNumber(number) {
   if (waitingForNewInput) {
       currentInput = number;
       waitingForNewInput = false;
   } else {
       // Якщо поточне значення "0", замінюємо його, інакше додаємо до нього
       currentInput = currentInput === '0' ? number : currentInput + number;
   }
   updateDisplay();
}

// Функція для обробки десяткової коми
function inputDecimal() {
   if (waitingForNewInput) {
       currentInput = '0,';
       waitingForNewInput = false;
   } else if (currentInput.indexOf(',') === -1) {
       // Додаємо кому тільки якщо її ще немає
       currentInput += ',';
   }
   updateDisplay();
}

// Функція для обробки операторів
function handleOperator(nextOperator) {
   const inputValue = parseFloat(currentInput.replace(',', '.'));

   if (previousInput === null) {
       // Перший операнд
       previousInput = inputValue;
   } else if (operator) {
       // Якщо вже є оператор, виконуємо попередню операцію
       const result = calculate();
       currentInput = String(result).replace('.', ',');
       previousInput = result;
       updateDisplay();
   }

   waitingForNewInput = true;
   operator = nextOperator;
}

// Функція для виконання обчислень
function calculate() {
   const prev = previousInput;
   const current = parseFloat(currentInput.replace(',', '.'));

   if (operator === '+') {
       return prev + current;
   } else if (operator === '-') {
       return prev - current;
   } else if (operator === '*') {
       return prev * current;
   } else if (operator === '/') {
       return prev / current;
   }
   return current;
}

// Функція для обробки кнопки "дорівнює"
function performCalculation() {
   if (operator && previousInput !== null) {
       const result = calculate();
       currentInput = String(result).replace('.', ',');
       previousInput = null;
       operator = null;
       waitingForNewInput = true;
       updateDisplay();
   }
}

// Функція для очищення калькулятора
function clearCalculator() {
   currentInput = '0';
   operator = null;
   previousInput = null;
   waitingForNewInput = false;
   updateDisplay();
}

// Обробка подій натискання кнопок
buttons.addEventListener('click', (e) => {
   const button = e.target;
   const value = button.getAttribute('data-value');

   if (!value) return; // Якщо кнопка не має data-value, ігноруємо

   // Обробка чисел (0-9)
   if (value >= '0' && value <= '9') {
       inputNumber(value);
   }
   // Обробка десяткової коми
   else if (value === '.') {
       inputDecimal();
   }
   // Обробка операторів
   else if (value === '+' || value === '-' || value === '*' || value === '/') {
       handleOperator(value);
   }
   // Обробка кнопки "дорівнює"
   else if (value === '=') {
       performCalculation();
   }
   // Обробка кнопки очищення
   else if (value === 'C') {
       clearCalculator();
   }
});

// Ініціалізація дисплея
updateDisplay();
