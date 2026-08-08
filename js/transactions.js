// js/transactions.js
const TransactionService = {
    getAll() {
        return StorageService.get().transactions;
    },

    getByUser(userId) {
        return this.getAll().filter(t => t.userId === userId);
    },

    add(transaction) {
        const db = StorageService.get();
        const newTransaction = {
            id: Date.now(),
            ...transaction
        };
        db.transactions.push(newTransaction);
        StorageService.save(db);
        return newTransaction;
    },

    delete(id) {
        const db = StorageService.get();
        db.transactions = db.transactions.filter(t => t.id !== id);
        StorageService.save(db);
    },

    getFinancialSummary(userId) {
        const txs = this.getByUser(userId);
        const ingresos = txs.filter(t => t.type === 'ingreso').reduce((sum, t) => sum + t.amount, 0);
        const gastos = txs.filter(t => t.type === 'gasto').reduce((sum, t) => sum + t.amount, 0);
        return { ingresos, gastos, balance: ingresos - gastos };
    }
};
