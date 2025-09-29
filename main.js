'use strict';

// elements
const form = document.querySelector('section form');
const amount = document.querySelector('#amount');
const expense = document.querySelector('#expense');
const category = document.querySelector('#category');

// functions
const formatCurrencyBRL = (amount) => {
  return amount.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

// Listeners

// Format amount
amount.addEventListener('input', function (e) {
  e.preventDefault();

  let newAmount = this.value.replace(/\D+/g, '');
  newAmount = Number(newAmount) / 100;

  this.value = formatCurrencyBRL(newAmount);
});

// submit event
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // create expense details object
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  };

  console.log(newExpense);
});
