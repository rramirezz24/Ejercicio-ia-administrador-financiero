// js/storage.js
const StorageService = {
    DB_KEY: 'finanzas_db',

    init() {
        if (!localStorage.getItem(this.DB_KEY)) {
            const initialData = {
                users: [
                    { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Administrador' },
                    { id: 2, username: 'usuario', password: 'usuario123', role: 'usuario', name: 'Juan Pérez' }
                ],
                categories: [
                    { id: 1, name: 'Salario', type: 'ingreso' },
                    { id: 2, name: 'Alimentación', type: 'gasto' },
                    { id: 3, name: 'Transporte', type: 'gasto' }
                ],
                transactions: [
                    { id: 1, userId: 2, type: 'ingreso', amount: 3000000, categoryId: 1, date: '2026-08-01', description: 'Pago nómina' },
                    { id: 2, userId: 2, type: 'gasto', amount: 500000, categoryId: 2, date: '2026-08-05', description: 'Supermercado' }
                ],
                budgets: [
                    { userId: 2, amount: 2000000, month: '2026-08' }
                ],
                session: null
            };
            this.save(initialData);
        }
    },

    get() {
        return JSON.parse(localStorage.getItem(this.DB_KEY));
    },

    save(data) {
        localStorage.setItem(this.DB_KEY, JSON.stringify(data));
    }
};

StorageService.init();
