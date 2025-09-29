'use strict';

const form = document.querySelector('section form');
const amount = document.querySelector('#amount');
const expense = document.querySelector('#expense');
const category = document.querySelector('#category');

const formatCurrencyBRL = (amount) => {
  return amount.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

amount.addEventListener('input', function (e) {
  e.preventDefault();

  let newAmount = this.value.replace(/\D+/g, '');
  newAmount = Number(newAmount) / 100;

  this.value = formatCurrencyBRL(newAmount);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
});
