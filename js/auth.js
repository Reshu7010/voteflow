/**
 * Auth module for handling user sessions via localStorage
 */
import { Utils } from './utils.js';

export const Auth = {
    // Check if a user is currently logged in
    getCurrentUser() {
        return Utils.getLocalData('voteflow_currentUser', null);
    },

    // Handle User Signup
    signup(name, email, password) {
        if (!name || !email || !password) {
            return { success: false, message: 'All fields are required.' };
        }

        const users = Utils.getLocalData('voteflow_users', []);
        
        // Check if email already exists
        const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (existingUser) {
            return { success: false, message: 'An account with this email already exists.' };
        }

        const newUser = {
            id: 'user_' + Date.now(),
            name: name,
            email: email,
            password: password, // In a real app, this would be hashed
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        Utils.saveLocalData('voteflow_users', users);
        
        // Auto-login after signup
        const { password: _, ...userSession } = newUser;
        Utils.saveLocalData('voteflow_currentUser', userSession);
        
        return { success: true, user: userSession };
    },

    // Handle User Login
    login(email, password) {
        if (!email || !password) {
            return { success: false, message: 'Email and password are required.' };
        }

        const users = Utils.getLocalData('voteflow_users', []);
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

        if (!user) {
            return { success: false, message: 'Invalid email or password.' };
        }

        // Remove password before saving session
        const { password: _, ...userSession } = user;
        Utils.saveLocalData('voteflow_currentUser', userSession);

        return { success: true, user: userSession };
    },

    // Handle User Logout
    logout() {
        localStorage.removeItem('voteflow_currentUser');
        window.location.href = 'login.html';
    },

    // Guard routes that require authentication
    requireAuth() {
        const user = this.getCurrentUser();
        if (!user) {
            window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
            return false;
        }
        return true;
    }
};
