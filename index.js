// Basic calculator logic
const display = document.getElementById('display');
let current = '';
let operator = '';
let previous = '';

function updateDisplay(val){
  display.value = val;
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent.trim();

    if(!isNaN(value) || value === '.'){ // numbers
      current += value;
      updateDisplay(current);
    }

    else if(value === 'C'){
      current = '';
      previous = '';
      operator = '';
      updateDisplay(0);
    }

    else if(value === '±'){
      current = String(parseFloat(current || '0') * -1);
      updateDisplay(current);
    }

    else if(value === '%'){
      current = String(parseFloat(current || '0') / 100);
      updateDisplay(current);
    }

    else if(['÷','×','−','+'].includes(value)){
      if(current === '' && previous === '') return;
      if(previous && current){
        calculate();
      }
      operator = value;
      previous = current;
      current = '';
    }

    else if(value === '='){
      if(previous && current && operator){
        calculate();
      }
    }
  });
});

function calculate(){
  let a = parseFloat(previous);
  let b = parseFloat(current);
  let result = 0;

  switch(operator){
    case '+': result = a + b; break;
    case '−': result = a - b; break;
    case '×': result = a * b; break;
    case '÷': result = b === 0 ? 'Error' : a / b; break;
  }

  updateDisplay(result);
  previous = String(result);
  current = '';
  operator = '';
}