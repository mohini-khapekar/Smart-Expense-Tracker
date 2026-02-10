export class FilterManager {
  constructor(transactionManager, renderCallback) {
    this.transactionManager = transactionManager;
    this.renderCallback = renderCallback;
    this.currentMonth = '';
    this.currentSearch = '';
  }

  init() {
    this.setupMonthFilter();
    this.setupSearch();
  }

  setupMonthFilter() {
    const monthFilter = document.getElementById('monthFilter');
    if (monthFilter) {
      monthFilter.addEventListener('change', (e) => {
        this.currentMonth = e.target.value;
        this.applyFilters();
      });
    }
  }

  setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentSearch = e.target.value;
        this.applyFilters();
      });
    }
  }

  applyFilters() {
    let filteredTransactions = this.transactionManager.getAllTransactions();

    if (this.currentMonth) {
      filteredTransactions = filteredTransactions.filter(
        t => t.month === this.currentMonth
      );
    }

    if (this.currentSearch) {
      const query = this.currentSearch.toLowerCase();
      filteredTransactions = filteredTransactions.filter(t => {
        return (
          t.description.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query) ||
          t.type.toLowerCase().includes(query)
        );
      });
    }

    this.transactionManager.filteredTransactions = filteredTransactions;
    this.renderCallback();
  }

  reset() {
    this.currentMonth = '';
    this.currentSearch = '';
    const monthFilter = document.getElementById('monthFilter');
    const searchInput = document.getElementById('searchInput');

    if (monthFilter) monthFilter.value = '';
    if (searchInput) searchInput.value = '';

    this.applyFilters();
  }
}
