import { TransactionManager } from './js/transactions.js';
import { FilterManager } from './js/filter.js';
import { ThemeManager } from './js/theme.js';

class App {
  constructor() {
    this.transactionManager = new TransactionManager();
    this.themeManager = new ThemeManager();
    this.filterManager = null;
    this.modal = null;
    this.transactionForm = null;
    this.transactionsList = null;
  }

  init() {
    this.themeManager.init();
    this.setupElements();
    this.setupModal();
    this.setupForm();
    this.filterManager = new FilterManager(
      this.transactionManager,
      () => this.render()
    );
    this.filterManager.init();
    this.render();
    this.setDefaultMonth();
  }

  setupElements() {
    this.modal = document.getElementById('transactionModal');
    this.transactionForm = document.getElementById('transactionForm');
    this.transactionsList = document.getElementById('transactionsList');
  }

  setupModal() {
    const addBtn = document.getElementById('addTransactionBtn');
    const closeBtn = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('cancelBtn');

    if (addBtn) {
      addBtn.addEventListener('click', () => this.openModal());
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeModal());
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => this.closeModal());
    }

    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.closeModal();
        }
      });
    }
  }

  setupForm() {
    if (this.transactionForm) {
      this.transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmit();
      });
    }
  }

  openModal() {
    if (this.modal) {
      this.modal.classList.add('active');
      this.transactionForm.reset();
      this.setDefaultMonth();
    }
  }

  closeModal() {
    if (this.modal) {
      this.modal.classList.remove('active');
      this.transactionForm.reset();
    }
  }

  setDefaultMonth() {
    const monthInput = document.getElementById('transactionMonth');
    if (monthInput) {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      monthInput.value = `${year}-${month}`;
    }
  }

  handleFormSubmit() {
    const type = document.getElementById('transactionType').value;
    const description = document.getElementById('transactionDescription').value;
    const amount = document.getElementById('transactionAmount').value;
    const category = document.getElementById('transactionCategory').value;
    const month = document.getElementById('transactionMonth').value;

    const transactionData = {
      type,
      description,
      amount: parseFloat(amount),
      category,
      month
    };

    this.transactionManager.addTransaction(transactionData);
    this.closeModal();
    this.filterManager.reset();
    this.render();
  }

  render() {
    this.transactionManager.renderTransactions(this.transactionsList);
    this.transactionManager.updateSummary();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
