// js/budgets.js
const BudgetService = {
    set(userId, amount, month) {
        const db = StorageService.get();
        const existing = db.budgets.find(b => b.userId === userId && b.month === month);
        if (existing) {
            existing.amount = amount;
        } else {
            db.budgets.push({ userId, amount, month });
        }
        StorageService.save(db);
    },
    get(userId, month) {
        return StorageService.get().budgets.find(b => b.userId === userId && b.month === month) || { amount: 0 };
    }
};
