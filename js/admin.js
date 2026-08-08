// js/admin.js
const AdminService = {
    getGeneralReport() {
        const db = StorageService.get();
        const users = db.users.filter(u => u.role !== 'admin');
        return users.map(user => {
            const txs = TransactionService.getByUser(user.id);
            const gastos = txs.filter(t => t.type === 'gasto').reduce((s, t) => s + t.amount, 0);
            const budget = BudgetService.get(user.id, new Date().toISOString().slice(0, 7));
            return {
                name: user.name,
                gastos,
                budget: budget.amount,
                overBudget: gastos > budget.amount
            };
        });
    }
};
