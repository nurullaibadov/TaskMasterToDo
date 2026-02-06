import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type Language = 'en' | 'az' | 'ru' | 'tr';

interface Translations {
  // Navigation & General
  dashboard: string;
  tasks: string;
  categories: string;
  settings: string;
  profile: string;
  logout: string;
  
  // Task Management
  addTask: string;
  editTask: string;
  deleteTask: string;
  taskTitle: string;
  taskDescription: string;
  dueDate: string;
  priority: string;
  category: string;
  status: string;
  completed: string;
  pending: string;
  inProgress: string;
  
  // Priorities
  high: string;
  medium: string;
  low: string;
  
  // Categories
  work: string;
  personal: string;
  shopping: string;
  health: string;
  finance: string;
  education: string;
  
  // Actions
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  add: string;
  search: string;
  filter: string;
  sortBy: string;
  
  // Dashboard
  welcomeBack: string;
  totalTasks: string;
  completedTasks: string;
  pendingTasks: string;
  overdueTasks: string;
  todaysTasks: string;
  weeklyProgress: string;
  productivityScore: string;
  recentActivity: string;
  
  // Messages
  noTasks: string;
  taskAdded: string;
  taskUpdated: string;
  taskDeleted: string;
  taskCompleted: string;
  
  // Time
  today: string;
  tomorrow: string;
  thisWeek: string;
  overdue: string;
  
  // Theme
  darkMode: string;
  lightMode: string;
  language: string;
  
  // Misc
  allTasks: string;
  myTasks: string;
  quickAdd: string;
  viewAll: string;
  noDescription: string;
  
  // Pomodoro Timer
  focusTime: string;
  shortBreak: string;
  longBreak: string;
  sessions: string;
  running: string;
  paused: string;
  
  // Stats
  taskStats: string;
  priorityDistribution: string;
  categoryBreakdown: string;
}

const translations: Record<Language, Translations> = {
  en: {
    dashboard: 'Dashboard',
    tasks: 'Tasks',
    categories: 'Categories',
    settings: 'Settings',
    profile: 'Profile',
    logout: 'Logout',
    addTask: 'Add Task',
    editTask: 'Edit Task',
    deleteTask: 'Delete Task',
    taskTitle: 'Task Title',
    taskDescription: 'Description',
    dueDate: 'Due Date',
    priority: 'Priority',
    category: 'Category',
    status: 'Status',
    completed: 'Completed',
    pending: 'Pending',
    inProgress: 'In Progress',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    work: 'Work',
    personal: 'Personal',
    shopping: 'Shopping',
    health: 'Health',
    finance: 'Finance',
    education: 'Education',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search tasks...',
    filter: 'Filter',
    sortBy: 'Sort by',
    welcomeBack: 'Welcome Back',
    totalTasks: 'Total Tasks',
    completedTasks: 'Completed',
    pendingTasks: 'Pending',
    overdueTasks: 'Overdue',
    todaysTasks: "Today's Tasks",
    weeklyProgress: 'Weekly Progress',
    productivityScore: 'Productivity Score',
    recentActivity: 'Recent Activity',
    noTasks: 'No tasks yet. Add your first task!',
    taskAdded: 'Task added successfully',
    taskUpdated: 'Task updated successfully',
    taskDeleted: 'Task deleted successfully',
    taskCompleted: 'Task completed!',
    today: 'Today',
    tomorrow: 'Tomorrow',
    thisWeek: 'This Week',
    overdue: 'Overdue',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    language: 'Language',
    allTasks: 'All Tasks',
    myTasks: 'My Tasks',
    quickAdd: 'Quick Add',
    viewAll: 'View All',
    noDescription: 'No description',
    focusTime: 'Focus Time',
    shortBreak: 'Short Break',
    longBreak: 'Long Break',
    sessions: 'sessions',
    running: 'Running',
    paused: 'Paused',
    taskStats: 'Task Statistics',
    priorityDistribution: 'Priority Distribution',
    categoryBreakdown: 'Category Breakdown',
  },
  az: {
    dashboard: 'İdarə Paneli',
    tasks: 'Tapşırıqlar',
    categories: 'Kateqoriyalar',
    settings: 'Parametrlər',
    profile: 'Profil',
    logout: 'Çıxış',
    addTask: 'Tapşırıq Əlavə Et',
    editTask: 'Tapşırığı Redaktə Et',
    deleteTask: 'Tapşırığı Sil',
    taskTitle: 'Tapşırıq Adı',
    taskDescription: 'Təsvir',
    dueDate: 'Son Tarix',
    priority: 'Prioritet',
    category: 'Kateqoriya',
    status: 'Status',
    completed: 'Tamamlandı',
    pending: 'Gözləyir',
    inProgress: 'Davam Edir',
    high: 'Yüksək',
    medium: 'Orta',
    low: 'Aşağı',
    work: 'İş',
    personal: 'Şəxsi',
    shopping: 'Alış-veriş',
    health: 'Sağlamlıq',
    finance: 'Maliyyə',
    education: 'Təhsil',
    save: 'Saxla',
    cancel: 'Ləğv Et',
    delete: 'Sil',
    edit: 'Redaktə',
    add: 'Əlavə Et',
    search: 'Tapşırıq axtar...',
    filter: 'Filtr',
    sortBy: 'Sırala',
    welcomeBack: 'Xoş Gəlmisiniz',
    totalTasks: 'Ümumi Tapşırıqlar',
    completedTasks: 'Tamamlandı',
    pendingTasks: 'Gözləyir',
    overdueTasks: 'Gecikmiş',
    todaysTasks: 'Bugünkü Tapşırıqlar',
    weeklyProgress: 'Həftəlik İrəliləyiş',
    productivityScore: 'Məhsuldarlıq Balı',
    recentActivity: 'Son Fəaliyyət',
    noTasks: 'Hələ tapşırıq yoxdur. İlk tapşırığınızı əlavə edin!',
    taskAdded: 'Tapşırıq uğurla əlavə edildi',
    taskUpdated: 'Tapşırıq uğurla yeniləndi',
    taskDeleted: 'Tapşırıq uğurla silindi',
    taskCompleted: 'Tapşırıq tamamlandı!',
    today: 'Bu gün',
    tomorrow: 'Sabah',
    thisWeek: 'Bu Həftə',
    overdue: 'Gecikmiş',
    darkMode: 'Qaranlıq Rejim',
    lightMode: 'İşıqlı Rejim',
    language: 'Dil',
    allTasks: 'Bütün Tapşırıqlar',
    myTasks: 'Mənim Tapşırıqlarım',
    quickAdd: 'Sürətli Əlavə',
    viewAll: 'Hamısına Bax',
    noDescription: 'Təsvir yoxdur',
    focusTime: 'Fokus Vaxtı',
    shortBreak: 'Qısa Fasilə',
    longBreak: 'Uzun Fasilə',
    sessions: 'sessiya',
    running: 'Çalışır',
    paused: 'Dayandırılıb',
    taskStats: 'Tapşırıq Statistikası',
    priorityDistribution: 'Prioritet Paylanması',
    categoryBreakdown: 'Kateqoriya Bölgüsü',
  },
  ru: {
    dashboard: 'Панель управления',
    tasks: 'Задачи',
    categories: 'Категории',
    settings: 'Настройки',
    profile: 'Профиль',
    logout: 'Выход',
    addTask: 'Добавить задачу',
    editTask: 'Редактировать задачу',
    deleteTask: 'Удалить задачу',
    taskTitle: 'Название задачи',
    taskDescription: 'Описание',
    dueDate: 'Срок выполнения',
    priority: 'Приоритет',
    category: 'Категория',
    status: 'Статус',
    completed: 'Завершено',
    pending: 'Ожидает',
    inProgress: 'В процессе',
    high: 'Высокий',
    medium: 'Средний',
    low: 'Низкий',
    work: 'Работа',
    personal: 'Личное',
    shopping: 'Покупки',
    health: 'Здоровье',
    finance: 'Финансы',
    education: 'Образование',
    save: 'Сохранить',
    cancel: 'Отмена',
    delete: 'Удалить',
    edit: 'Редактировать',
    add: 'Добавить',
    search: 'Поиск задач...',
    filter: 'Фильтр',
    sortBy: 'Сортировать по',
    welcomeBack: 'С возвращением',
    totalTasks: 'Всего задач',
    completedTasks: 'Завершено',
    pendingTasks: 'Ожидает',
    overdueTasks: 'Просрочено',
    todaysTasks: 'Задачи на сегодня',
    weeklyProgress: 'Недельный прогресс',
    productivityScore: 'Показатель продуктивности',
    recentActivity: 'Недавняя активность',
    noTasks: 'Пока нет задач. Добавьте первую задачу!',
    taskAdded: 'Задача успешно добавлена',
    taskUpdated: 'Задача успешно обновлена',
    taskDeleted: 'Задача успешно удалена',
    taskCompleted: 'Задача завершена!',
    today: 'Сегодня',
    tomorrow: 'Завтра',
    thisWeek: 'На этой неделе',
    overdue: 'Просрочено',
    darkMode: 'Тёмный режим',
    lightMode: 'Светлый режим',
    language: 'Язык',
    allTasks: 'Все задачи',
    myTasks: 'Мои задачи',
    quickAdd: 'Быстрое добавление',
    viewAll: 'Смотреть все',
    noDescription: 'Нет описания',
    focusTime: 'Время фокуса',
    shortBreak: 'Короткий перерыв',
    longBreak: 'Длинный перерыв',
    sessions: 'сессий',
    running: 'Работает',
    paused: 'Пауза',
    taskStats: 'Статистика задач',
    priorityDistribution: 'Распределение приоритетов',
    categoryBreakdown: 'Разбивка по категориям',
  },
  tr: {
    dashboard: 'Kontrol Paneli',
    tasks: 'Görevler',
    categories: 'Kategoriler',
    settings: 'Ayarlar',
    profile: 'Profil',
    logout: 'Çıkış',
    addTask: 'Görev Ekle',
    editTask: 'Görevi Düzenle',
    deleteTask: 'Görevi Sil',
    taskTitle: 'Görev Başlığı',
    taskDescription: 'Açıklama',
    dueDate: 'Bitiş Tarihi',
    priority: 'Öncelik',
    category: 'Kategori',
    status: 'Durum',
    completed: 'Tamamlandı',
    pending: 'Bekliyor',
    inProgress: 'Devam Ediyor',
    high: 'Yüksek',
    medium: 'Orta',
    low: 'Düşük',
    work: 'İş',
    personal: 'Kişisel',
    shopping: 'Alışveriş',
    health: 'Sağlık',
    finance: 'Finans',
    education: 'Eğitim',
    save: 'Kaydet',
    cancel: 'İptal',
    delete: 'Sil',
    edit: 'Düzenle',
    add: 'Ekle',
    search: 'Görev ara...',
    filter: 'Filtre',
    sortBy: 'Sırala',
    welcomeBack: 'Tekrar Hoşgeldiniz',
    totalTasks: 'Toplam Görevler',
    completedTasks: 'Tamamlandı',
    pendingTasks: 'Bekliyor',
    overdueTasks: 'Gecikmiş',
    todaysTasks: 'Bugünün Görevleri',
    weeklyProgress: 'Haftalık İlerleme',
    productivityScore: 'Verimlilik Puanı',
    recentActivity: 'Son Aktivite',
    noTasks: 'Henüz görev yok. İlk görevinizi ekleyin!',
    taskAdded: 'Görev başarıyla eklendi',
    taskUpdated: 'Görev başarıyla güncellendi',
    taskDeleted: 'Görev başarıyla silindi',
    taskCompleted: 'Görev tamamlandı!',
    today: 'Bugün',
    tomorrow: 'Yarın',
    thisWeek: 'Bu Hafta',
    overdue: 'Gecikmiş',
    darkMode: 'Karanlık Mod',
    lightMode: 'Aydınlık Mod',
    language: 'Dil',
    allTasks: 'Tüm Görevler',
    myTasks: 'Görevlerim',
    quickAdd: 'Hızlı Ekle',
    viewAll: 'Tümünü Gör',
    noDescription: 'Açıklama yok',
    focusTime: 'Odaklanma Zamanı',
    shortBreak: 'Kısa Mola',
    longBreak: 'Uzun Mola',
    sessions: 'oturum',
    running: 'Çalışıyor',
    paused: 'Duraklatıldı',
    taskStats: 'Görev İstatistikleri',
    priorityDistribution: 'Öncelik Dağılımı',
    categoryBreakdown: 'Kategori Dağılımı',
  },
};

const languageNames: Record<Language, string> = {
  en: 'English',
  az: 'Azərbaycan',
  ru: 'Русский',
  tr: 'Türkçe',
};

const languageFlags: Record<Language, string> = {
  en: '🇬🇧',
  az: '🇦🇿',
  ru: '🇷🇺',
  tr: '🇹🇷',
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  languages: Language[];
  getLanguageName: (lang: Language) => string;
  getLanguageFlag: (lang: Language) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('tasktracker-language');
    return (saved as Language) || 'en';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('tasktracker-language', lang);
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    languages: ['en', 'az', 'ru', 'tr'],
    getLanguageName: (lang: Language) => languageNames[lang],
    getLanguageFlag: (lang: Language) => languageFlags[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
