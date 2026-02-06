
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, usersDB } from '@/lib/db';
import { toast } from 'sonner';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, fullName: string) => Promise<void>;
    updateUser: (updates: Partial<User>) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
    isFaceScanning: boolean;
    setFaceScanning: (scanning: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isFaceScanning, setIsFaceScanning] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('taskmaster-active-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));

            const allUsers = usersDB.getAll();
            const foundUser = allUsers.find(u => u.email === email && u.password === password);

            if (foundUser) {
                setUser(foundUser);
                localStorage.setItem('taskmaster-active-user', JSON.stringify(foundUser));
                toast.success('Welcome back, ' + foundUser.fullName);
            } else {
                toast.error('Invalid email or password');
                throw new Error('Invalid credentials');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (email: string, password: string, fullName: string) => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 800));

            const allUsers = usersDB.getAll();
            if (allUsers.find(u => u.email === email)) {
                toast.error('Email already exists');
                throw new Error('User already exists');
            }

            const newUser = usersDB.create({
                email,
                password,
                fullName,
            });

            setUser(newUser);
            localStorage.setItem('taskmaster-active-user', JSON.stringify(newUser));
            toast.success('Account created successfully!');
        } finally {
            setIsLoading(false);
        }
    };

    const updateUser = async (updates: Partial<User>) => {
        if (!user) return;
        try {
            const updatedUser = usersDB.update(user.id, updates);
            if (updatedUser) {
                setUser(updatedUser);
                localStorage.setItem('taskmaster-active-user', JSON.stringify(updatedUser));
                toast.success('Profile updated successfully');
            }
        } catch (error) {
            toast.error('Failed to update profile');
        }
    };

    const setFaceScanning = (scanning: boolean) => {
        setIsFaceScanning(scanning);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('taskmaster-active-user');
        toast.info('Logged out successfully');
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            login,
            register,
            updateUser,
            logout,
            isAuthenticated: !!user,
            isFaceScanning,
            setFaceScanning
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
