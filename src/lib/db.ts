
// Generic DB interface for CRUD operations
export interface DB<T extends { id: string }> {
    getAll: () => T[];
    getById: (id: string) => T | undefined;
    create: (item: Omit<T, 'id'>) => T;
    update: (id: string, updates: Partial<T>) => T | undefined;
    delete: (id: string) => boolean;
}

// Factory function to create a LocalStorage-backed DB
export const createDB = <T extends { id: string }>(key: string): DB<T> => {
    const getStoredData = (): T[] => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    };

    const setStoredData = (data: T[]): void => {
        localStorage.setItem(key, JSON.stringify(data));
    };

    return {
        getAll: () => getStoredData(),
        getById: (id: string) => getStoredData().find((item) => item.id === id),
        create: (item: Omit<T, 'id'>) => {
            const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) } as T;
            const data = getStoredData();
            data.push(newItem);
            setStoredData(data);
            return newItem;
        },
        update: (id: string, updates: Partial<T>) => {
            const data = getStoredData();
            const index = data.findIndex((item) => item.id === id);
            if (index === -1) return undefined;

            const updatedItem = { ...data[index], ...updates };
            data[index] = updatedItem;
            setStoredData(data);
            return updatedItem;
        },
        delete: (id: string) => {
            const data = getStoredData();
            const initialLength = data.length;
            const filteredData = data.filter((item) => item.id !== id);
            setStoredData(filteredData);
            return filteredData.length < initialLength;
        },
    };
};

// Define entities
export interface User {
    id: string;
    email: string;
    password: string; // In a real app, this would be hashed
    fullName: string;
    avatar?: string;
}

export interface Task {
    id: string;
    userId: string;
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
    category: string;
    status: 'pending' | 'in-progress' | 'completed';
    dueDate: string | null;
    createdAt: string;
    completedAt: string | null;
}

// Initialize DBs
export const usersDB = createDB<User>('taskmaster-users');
export const tasksDB = createDB<Task>('taskmaster-tasks');
