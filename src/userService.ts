// src/userService.ts
import type { User } from './types';

const loadUsers = (): User[] => {
    const stored = sessionStorage.getItem('users');
    if (stored) {
        // כאן הוספנו את ה-Casting (as User[])
        return JSON.parse(stored) as User[]; 
    }
    
    const initialUsers: User[] = [
        { id: 1, username: 'jsmith', email: 'jsmith@example.com', isAdmin: false, password: '1234', isBlocked: false },
        { id: 2, username: 'Tehila', email: 'Tehila@gmail.com', isAdmin: true, password: '1234', isBlocked: false },
        { id: 3, username: 'bwilson', email: 'bwilson@example.com', isAdmin: false, password: '1234', isBlocked: false },
    ];
    sessionStorage.setItem('users', JSON.stringify(initialUsers));
    return initialUsers;
};

let users: User[] = loadUsers();
let currentUser: User | null = null;
let changeListener: ((user: User | null) => void) | null = null; 

const saveUsers = () => {
    sessionStorage.setItem('users', JSON.stringify(users));
};

export function login(username: string, password: string): User | { error: string } | null {
    users = loadUsers();
    const user = users.find(
        u => (u.username === username || u.email === username) && u.password === password
    );
    if (user) {
        if (user.isBlocked) {
            return { error: 'Your account has been blocked by the admin.' };
        }
        return user; 
    }
    return null;
}

export function register(username: string, email: string, password: string): { user?: User, error?: string } {
    users = loadUsers();
    if (users.find(u => u.username === username))
        return { error: 'Username already taken.' };
    if (users.find(u => u.email === email))
        return { error: 'Email already registered.' };
        
    const newUser: User = { 
        id: Date.now().toString(), 
        username, 
        email, 
        password, 
        isAdmin: false,
        isBlocked: false 
    };
    
    users.push(newUser);
    saveUsers();
    return { user: newUser };
}

export function updateProfile(id: string | number, updatedData: Partial<User>) {
    users = loadUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users[index] = { ...users[index], ...updatedData };
        saveUsers();
        if (currentUser && currentUser.id === id) {
            setCurrentUser(users[index]);
        }
        return users[index];
    }
    return null;
}

export function updateUserAsAdmin(id: string | number, updatedData: Partial<User>) {
    users = loadUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users[index] = { ...users[index], ...updatedData };
        saveUsers();
        return users[index];
    }
    return null;
}

export function toggleBlockUser(id: string | number) {
    users = loadUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users[index].isBlocked = !users[index].isBlocked;
        saveUsers();
        return users[index];
    }
    return null;
}

export function deleteUser(id: string | number) {
    users = loadUsers();
    users = users.filter(u => u.id !== id);
    saveUsers();
}

export function getUsers(): User[] {
    return loadUsers();
}

export function getCurrentUser(): User | null {
    return currentUser;
}

export function logout() {
    currentUser = null;
    if (changeListener) changeListener(null);
}

export function setCurrentUser(user: User) {
    currentUser = user;
    if (changeListener) changeListener(user); 
}

export function subscribeToUserChange(callback: (user: User | null) => void) {
    changeListener = callback;
}