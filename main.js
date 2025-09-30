'use strict';

// elements
const form = document.querySelector('section form');
const amount = document.querySelector('#amount');
const expense = document.querySelector('#expense');
const category = document.querySelector('#category');
const list = document.querySelector('aside ul');
const expensesLength = document.querySelector('aside header p span');
const expensesTotal = document.querySelector('aside header h2');

// functions
const formatCurrencyBRL = (amount) => {
  return amount.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

// update expenses length and total cost
const updateTotals = () => {
  try {
    const items = list.children;
    expensesLength.textContent = `${items.length} ${
      items.length > 1 ? 'despesas' : 'despesa'
    }`;

    let total = 0;

    for (let i = 0; i < items.length; i++) {
      const itemAmount = items[i].querySelector('.expense-amount');

      let value = itemAmount.textContent.replace(/[^\d]/g, '');
      value = value / 100;

      if (isNaN(value))
        throw new Error('Não é possível somar o valor informado (NaN)');

      total += value;

      console.log(formatCurrencyBRL(value));
    }

    const symbolBRL = document.createElement('small');
    symbolBRL.textContent = 'R$';
    total = formatCurrencyBRL(total).replace('R$', '');

    expensesTotal.innerHTML = '';
    expensesTotal.append(symbolBRL, total);
  } catch (err) {
    console.log('Não foi possível atualizar os totais -> ', err);
  }
};

const clearForm = () => {
  amount.value = '';
  expense.value = '';
  category.value = '';
};

// add expense
const expenseAdd = (newExpense) => {
  try {
    // create list element
    const expenseItem = document.createElement('li');
    expenseItem.classList.add('expense');

    // create expense icon
    const expenseIcon = document.createElement('img');
    expenseIcon.setAttribute('src', `./img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute('alt', `Ícone de tipo da despesa`);

    // create expense name and category
    const expenseInfo = document.createElement('div');
    expenseInfo.classList.add('expense-info');

    const expenseName = document.createElement('strong');
    const expenseCategory = document.createElement('span');
    expenseName.textContent = newExpense.expense;
    expenseCategory.textContent = newExpense.category_name;
    expenseInfo.append(expenseName, expenseCategory);

    // create expense amount
    const expenseAmount = document.createElement('span');
    expenseAmount.classList.add('expense-amount');
    expenseAmount.innerHTML = `
      <small>R$</small>
      ${newExpense.amount.replace('R$', '')}
    `;

    // create remove img
    const expenseRemove = document.createElement('img');
    expenseRemove.classList.add('remove-icon');
    expenseRemove.setAttribute('src', './img/remove.svg');
    expenseRemove.setAttribute('alt', 'remover');

    // create final element
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, expenseRemove);

    // add element to list
    list.append(expenseItem);

    updateTotals();
    clearForm();
  } catch (err) {
    console.log('Não foi possível atualizar a lista de despesas ->', err);
  }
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

  expenseAdd(newExpense);
});

// remove item
list.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-icon')) {
    // get li parent and remove
    const item = e.target.closest('.expense');
    item.remove();
    updateTotals();
  }
});
