// Simple authentication utility for demo purposes
// WARNING: This is NOT secure for production use!

const AUTH_KEY = 'base_admin_auth';
const DEFAULT_PASSWORD = 'admin123'; // Change this!

export const login = (password) => {
    if (password === DEFAULT_PASSWORD) {
        const authData = {
            isAuthenticated: true,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
        return true;
    }
    return false;
};

export const logout = () => {
    localStorage.removeItem(AUTH_KEY);
};

export const isAuthenticated = () => {
    const authData = localStorage.getItem(AUTH_KEY);
    if (!authData) return false;

    try {
        const parsed = JSON.parse(authData);
        return parsed.isAuthenticated === true;
    } catch {
        return false;
    }
};
