
import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTasks } from '@/contexts/TaskContext';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import StatsCards from '@/components/StatsCards';
import ProgressRing from '@/components/ProgressRing';
import TodaysTasks from '@/components/TodaysTasks';
import CategoryBreakdown from '@/components/CategoryBreakdown';
import TaskList from '@/components/TaskList';
import AddTaskModal from '@/components/AddTaskModal';
import PomodoroTimer from '@/components/PomodoroTimer';
import AnalogClock from '@/components/AnalogClock';
import TaskStats from '@/components/TaskStats';
import FloatingActionButton from '@/components/FloatingActionButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Sparkles, ArrowDown, Search, Filter } from 'lucide-react';

const Index = () => {
  const { t } = useLanguage();
  const { stats, tasks } = useTasks();
  const { user } = useAuth();
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/50">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 py-12 md:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-border/50 mb-8 animate-fade-in shadow-lg">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {stats.completionRate}% {t.productivityScore.toLowerCase()}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in tracking-tight" style={{ animationDelay: '0.1s' }}>
              {t.welcomeBack}, <span className="text-gold-gradient">{user?.fullName.split(' ')[0]}</span>
              <span className="text-gold-gradient"> ✨</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto animate-fade-in leading-relaxed" style={{ animationDelay: '0.2s' }}>
              Your luxury workspace is ready. You have <span className="text-primary font-bold">{stats.pending} tasks</span> waiting for your magic touch.
            </p>

            {/* Search & Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder={t.search}
                  className="pl-12 h-14 bg-background/50 backdrop-blur-md border-border/50 shadow-xl rounded-2xl focus:ring-primary/20"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                onClick={() => setAddModalOpen(true)}
                className="btn-luxury h-14 px-10 text-lg rounded-2xl w-full sm:w-auto shadow-2xl transition-all duration-500"
              >
                <Plus className="w-6 h-6 mr-2" />
                {t.addTask}
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer hover:text-primary transition-colors">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <StatsCards />
      </section>

      {/* Main Content Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Task List */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-3xl font-bold text-foreground">
                  {t.myTasks}
                </h2>
                <div className="px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-bold border border-border/50">
                  {tasks.length}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-9 gap-2 border-border/50 rounded-lg">
                  <Filter className="w-4 h-4" />
                  {t.filter}
                </Button>
                <Button
                  onClick={() => setAddModalOpen(true)}
                  className="btn-luxury h-9 px-4 rounded-lg"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {t.quickAdd}
                </Button>
              </div>
            </div>

            {/* Task List */}
            <div className="glass-card rounded-3xl p-6 border border-border/30 shadow-2xl">
              <TaskList />
            </div>
          </div>

          {/* Right Column - Widgets */}
          <div className="space-y-8">
            <div className="glass-card rounded-3xl p-6 border border-border/30 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl" />
              <AnalogClock />
            </div>

            <div className="glass-card rounded-3xl p-6 border border-border/30 shadow-xl">
              <ProgressRing />
            </div>

            <PomodoroTimer />

            <TodaysTasks />

            <div className="glass-card rounded-3xl p-6 border border-border/30 shadow-xl">
              <h3 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                {t.taskStats}
              </h3>
              <TaskStats />
            </div>

            <CategoryBreakdown />
          </div>
        </div>
      </section>

      {/* Add Task Modal */}
      <AddTaskModal open={addModalOpen} onOpenChange={setAddModalOpen} />

      {/* Floating Action Button */}
      <FloatingActionButton
        onAddTask={() => setAddModalOpen(true)}
      />

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-display text-xl font-bold">TaskMaster Pro</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
            The ultimate luxury productivity companion. Crafted for performers and achievers.
          </p>
          <div className="w-12 h-1 bg-gradient-luxury mx-auto rounded-full mb-8" />
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} TaskMaster Pro. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
