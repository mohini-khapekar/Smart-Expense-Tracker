import { storage } from './storage.js';

const categoryIcons = {
  Food: '🍔',
  Rent: '🏠',
  Travel: '✈️',
  Salary: '💼',
  Shopping: '🛍️',
  Others: '📦'
};

export class TransactionManager {
  constructor() {
    this.transactions = storage.getTransactions();
    this.filteredTransactions = [...this.transactions];
  }

  getAllTransactions() {
    return this.transactions;
  }

  getFilteredTransactions() {
    return this.filteredTransactions;
  }

  addTransaction(transactionData) {
    const newTransaction = storage.addTransaction(transactionData);
    this.transactions = storage.getTransactions();
    this.filteredTransactions = [...this.transactions];
    return newTransaction;
  }

  deleteTransaction(id) {
    storage.deleteTransaction(id);
    this.transactions = storage.getTransactions();
    this.filteredTransactions = this.filteredTransactions.filter(t => t.id !== id);
    return true;
  }

  filterByMonth(month) {
    if (!month) {
      this.filteredTransactions = [...this.transactions];
    } else {
      this.filteredTransactions = this.transactions.filter(t => t.month === month);
    }
    return this.filteredTransactions;
  }

  searchTransactions(query) {
    const lowerQuery = query.toLowerCase();
    this.filteredTransactions = this.transactions.filter(t => {
      return (
        t.description.toLowerCase().includes(lowerQuery) ||
        t.category.toLowerCase().includes(lowerQuery) ||
        t.type.toLowerCase().includes(lowerQuery)
      );
    });
    return this.filteredTransactions;
  }

  calculateSummary(transactions = this.filteredTransactions) {
    const summary = {
      totalIncome: 0,
      totalExpense: 0,
      netBalance: 0
    };

    transactions.forEach(t => {
      const amount = parseFloat(t.amount);
      if (t.type === 'income') {
        summary.totalIncome += amount;
      } else {
        summary.totalExpense += amount;
      }
    });

    summary.netBalance = summary.totalIncome - summary.totalExpense;
    return summary;
  }

  renderTransactions(container) {
    if (this.filteredTransactions.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <p>No transactions found</p>
          <p class="empty-subtitle">Try adjusting your filters or add a new transaction</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.filteredTransactions
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(t => this.createTransactionHTML(t))
      .join('');

    this.attachDeleteListeners(container);
  }

  createTransactionHTML(transaction) {
    const icon = categoryIcons[transaction.category] || '📦';
    const amountClass = transaction.type === 'income' ? 'income' : 'expense';
    const amountPrefix = transaction.type === 'income' ? '+' : '-';
    const categoryClass = transaction.category.toLowerCase();
    const monthFormatted = this.formatMonth(transaction.month);

    return `
      <div class="transaction-item" data-id="${transaction.id}">
        <div class="transaction-info">
          <div class="transaction-icon ${categoryClass}">
            ${icon}
          </div>
          <div class="transaction-details">
            <div class="transaction-description">${transaction.description}</div>
            <div class="transaction-meta">
              <span class="transaction-category">${transaction.category}</span>
              <span class="transaction-month">${monthFormatted}</span>
            </div>
          </div>
        </div>
        <div class="transaction-amount ${amountClass}">
          ${amountPrefix}$${parseFloat(transaction.amount).toFixed(2)}
        </div>
        <div class="transaction-actions">
          <button class="btn-delete" data-id="${transaction.id}">Delete</button>
        </div>
      </div>
    `;
  }

  formatMonth(monthString) {
    const [year, month] = monthString.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  attachDeleteListeners(container) {
    const deleteButtons = container.querySelectorAll('.btn-delete');
    deleteButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = button.getAttribute('data-id');
        if (confirm('Are you sure you want to delete this transaction?')) {
          this.deleteTransaction(id);
          this.renderTransactions(container);
          this.updateSummary();
        }
      });
    });
  }

  updateSummary() {
    const summary = this.calculateSummary();

    const totalIncomeEl = document.getElementById('totalIncome');
    const totalExpenseEl = document.getElementById('totalExpense');
    const netBalanceEl = document.getElementById('netBalance');

    if (totalIncomeEl) {
      totalIncomeEl.textContent = `$${summary.totalIncome.toFixed(2)}`;
    }
    if (totalExpenseEl) {
      totalExpenseEl.textContent = `$${summary.totalExpense.toFixed(2)}`;
    }
    if (netBalanceEl) {
      netBalanceEl.textContent = `$${summary.netBalance.toFixed(2)}`;
    }
  }
}
