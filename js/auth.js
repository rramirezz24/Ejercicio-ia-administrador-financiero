// js/auth.js
const AuthService = {
    login(username, password) {
        const db = StorageService.get();
        const user = db.users.find(u => u.username === username && u.password === password);

        if (user) {
            db.session = { userId: user.id, role: user.role, name: user.name };
            StorageService.save(db);
            return true;
        }
        return false;
    },

    logout() {
        const db = StorageService.get();
        db.session = null;
        StorageService.save(db);
        window.location.href = 'index.html';
    },

    getCurrentUser() {
        return StorageService.get().session;
    },

    isAuthenticated() {
        return !!this.getCurrentUser();
    }
};
