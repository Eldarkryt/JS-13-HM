const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};
const account = {
  // Поточний баланс рахунку
  balance: 0,

  // Історія транзакцій

  transactions: [],
  /*
   * Метод створює і повертає об'єкт транзакції.
   * Приймає суму і тип транзакції.
   */

  createTransaction(amount, type) {
    return {
      id: Math.floor(Math.random() * 100000),
      amount: amount,
      type: type,
    };
  },
  /*
   * Метод відповідає за додавання суми до балансу.
   * Приймає суму танзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій
   */
  deposit(amount) {
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);

    this.balance += amount;
    this.transactions.push(transaction);
  },

  /*
   * Метод відповідає за зняття суми з балансу.
   * Приймає суму танзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій.
   *
   * Якщо amount більше, ніж поточний баланс, виводь повідомлення
   * про те, що зняття такої суми не можливо, недостатньо коштів.
   */
  withdraw(amount) {
       if (amount > this.balance) {
         console.log('Недостатньо коштів');
         return;
       }
    const withdraw = this.createTransaction(amount, Transaction.WITHDRAW);
    this.balance -= amount;
   this.transactions.push(withdraw);
  },

  /*
   * Метод повертає поточний баланс
   */
  getBalance() {
   return this.balance;
  },
  /*
   * Метод шукає і повертає об'єкт транзакції по id
   */
  getTransactionDetails(id) {
    for (let item of this.transactions) {
      if (item.id === id) {
        return item;
      }
    }
  },

  /*

   * Метод повертає кількість коштів
   * певного типу транзакції з усієї історії транзакцій
   */

  getTransactionTotal(type) {
    let total = 0;
    for (let item of this.transactions) {
      if (item.type === type) {
        total += item.amount
      }
    }
    return total
  },
};


