import { Task, Priority, TaskStatus, Category } from '@/contexts/TaskContext';

const DB_NAME = 'taskmaster_db';
const DB_VERSION = 1;
const STORE_NAME = 'tasks';

class TaskDatabase {
  private db: IDBDatabase | null = null;
  private initPromise: Promise<void> | null = null;

  async init(): Promise<void> {
    if (this.db) return;
    if (this.initPromise) return this.initPromise;

    this.initPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        console.error('Failed to open database:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        console.log('Database opened successfully');
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          
          // Create indexes for efficient querying
          store.createIndex('status', 'status', { unique: false });
          store.createIndex('category', 'category', { unique: false });
          store.createIndex('priority', 'priority', { unique: false });
          store.createIndex('dueDate', 'dueDate', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
          
          console.log('Database schema created');
        }
      };
    });

    return this.initPromise;
  }

  private async getStore(mode: IDBTransactionMode): Promise<IDBObjectStore> {
    await this.init();
    if (!this.db) throw new Error('Database not initialized');
    const transaction = this.db.transaction(STORE_NAME, mode);
    return transaction.objectStore(STORE_NAME);
  }

  // CREATE
  async create(task: Task): Promise<Task> {
    const store = await this.getStore('readwrite');
    
    return new Promise((resolve, reject) => {
      const serializedTask = this.serializeTask(task);
      const request = store.add(serializedTask);
      
      request.onsuccess = () => {
        console.log('Task created:', task.id);
        resolve(task);
      };
      
      request.onerror = () => {
        console.error('Failed to create task:', request.error);
        reject(request.error);
      };
    });
  }

  // READ - Get all tasks
  async getAll(): Promise<Task[]> {
    const store = await this.getStore('readonly');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      
      request.onsuccess = () => {
        const tasks = request.result.map(this.deserializeTask);
        resolve(tasks);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // READ - Get single task by ID
  async getById(id: string): Promise<Task | null> {
    const store = await this.getStore('readonly');
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      
      request.onsuccess = () => {
        if (request.result) {
          resolve(this.deserializeTask(request.result));
        } else {
          resolve(null);
        }
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // READ - Get tasks by status
  async getByStatus(status: TaskStatus): Promise<Task[]> {
    const store = await this.getStore('readonly');
    const index = store.index('status');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(status);
      
      request.onsuccess = () => {
        const tasks = request.result.map(this.deserializeTask);
        resolve(tasks);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // READ - Get tasks by category
  async getByCategory(category: Category): Promise<Task[]> {
    const store = await this.getStore('readonly');
    const index = store.index('category');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(category);
      
      request.onsuccess = () => {
        const tasks = request.result.map(this.deserializeTask);
        resolve(tasks);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // READ - Get tasks by priority
  async getByPriority(priority: Priority): Promise<Task[]> {
    const store = await this.getStore('readonly');
    const index = store.index('priority');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(priority);
      
      request.onsuccess = () => {
        const tasks = request.result.map(this.deserializeTask);
        resolve(tasks);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // UPDATE
  async update(id: string, updates: Partial<Task>): Promise<Task | null> {
    const existingTask = await this.getById(id);
    if (!existingTask) return null;

    const updatedTask = { ...existingTask, ...updates };
    const store = await this.getStore('readwrite');
    
    return new Promise((resolve, reject) => {
      const serializedTask = this.serializeTask(updatedTask);
      const request = store.put(serializedTask);
      
      request.onsuccess = () => {
        console.log('Task updated:', id);
        resolve(updatedTask);
      };
      
      request.onerror = () => {
        console.error('Failed to update task:', request.error);
        reject(request.error);
      };
    });
  }

  // DELETE
  async delete(id: string): Promise<boolean> {
    const store = await this.getStore('readwrite');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      
      request.onsuccess = () => {
        console.log('Task deleted:', id);
        resolve(true);
      };
      
      request.onerror = () => {
        console.error('Failed to delete task:', request.error);
        reject(request.error);
      };
    });
  }

  // DELETE ALL
  async deleteAll(): Promise<void> {
    const store = await this.getStore('readwrite');
    
    return new Promise((resolve, reject) => {
      const request = store.clear();
      
      request.onsuccess = () => {
        console.log('All tasks deleted');
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  // BULK INSERT
  async bulkInsert(tasks: Task[]): Promise<void> {
    const store = await this.getStore('readwrite');
    
    return new Promise((resolve, reject) => {
      let completed = 0;
      
      tasks.forEach(task => {
        const serializedTask = this.serializeTask(task);
        const request = store.put(serializedTask);
        
        request.onsuccess = () => {
          completed++;
          if (completed === tasks.length) {
            console.log(`Bulk inserted ${tasks.length} tasks`);
            resolve();
          }
        };
        
        request.onerror = () => {
          reject(request.error);
        };
      });

      if (tasks.length === 0) resolve();
    });
  }

  // Search tasks by title/description
  async search(query: string): Promise<Task[]> {
    const allTasks = await this.getAll();
    const lowerQuery = query.toLowerCase();
    
    return allTasks.filter(task => 
      task.title.toLowerCase().includes(lowerQuery) ||
      task.description.toLowerCase().includes(lowerQuery)
    );
  }

  // Get overdue tasks
  async getOverdue(): Promise<Task[]> {
    const allTasks = await this.getAll();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return allTasks.filter(task => {
      if (!task.dueDate || task.status === 'completed') return false;
      const dueDate = new Date(task.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate < today;
    });
  }

  // Get today's tasks
  async getTodaysTasks(): Promise<Task[]> {
    const allTasks = await this.getAll();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return allTasks.filter(task => {
      if (!task.dueDate) return false;
      const dueDate = new Date(task.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate >= today && dueDate < tomorrow;
    });
  }

  // Get statistics
  async getStats(): Promise<{
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
    overdue: number;
    completionRate: number;
    byCategory: Record<Category, number>;
    byPriority: Record<Priority, number>;
  }> {
    const allTasks = await this.getAll();
    const overdueTasks = await this.getOverdue();
    
    const total = allTasks.length;
    const completed = allTasks.filter(t => t.status === 'completed').length;
    const pending = allTasks.filter(t => t.status === 'pending').length;
    const inProgress = allTasks.filter(t => t.status === 'in-progress').length;
    const overdue = overdueTasks.length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const byCategory: Record<Category, number> = {
      work: 0,
      personal: 0,
      shopping: 0,
      health: 0,
      finance: 0,
      education: 0,
    };

    const byPriority: Record<Priority, number> = {
      high: 0,
      medium: 0,
      low: 0,
    };

    allTasks.forEach(task => {
      byCategory[task.category]++;
      byPriority[task.priority]++;
    });

    return {
      total,
      completed,
      pending,
      inProgress,
      overdue,
      completionRate,
      byCategory,
      byPriority,
    };
  }

  // Serialize task for storage (convert Date to string)
  private serializeTask(task: Task): any {
    return {
      ...task,
      dueDate: task.dueDate?.toISOString() || null,
      createdAt: task.createdAt.toISOString(),
      completedAt: task.completedAt?.toISOString() || null,
    };
  }

  // Deserialize task from storage (convert string to Date)
  private deserializeTask(data: any): Task {
    return {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      createdAt: new Date(data.createdAt),
      completedAt: data.completedAt ? new Date(data.completedAt) : null,
    };
  }
}

// Export singleton instance
export const taskDB = new TaskDatabase();
