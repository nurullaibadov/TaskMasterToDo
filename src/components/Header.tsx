import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { Sparkles, LogOut, User as UserIcon, Settings, ChevronDown, Link as LinkIcon } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header: React.FC = () => {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-border/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-luxury flex items-center justify-center shadow-luxury animate-pulse-glow group-hover:scale-105 transition-transform duration-500">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="absolute -inset-1 bg-gradient-luxury rounded-xl opacity-30 blur-lg group-hover:opacity-50 transition-opacity" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground tracking-tight">
              TaskMaster
            </h1>
            <p className="text-xs text-muted-foreground -mt-0.5 font-medium">Pro Edition</p>
          </div>
        </Link>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 border-r border-border/50 pr-4">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-foreground leading-none">{user.fullName}</p>
                    <p className="text-xs text-muted-foreground mt-1">Premium Plan</p>
                  </div>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-secondary border border-border/50 flex items-center justify-center overflow-hidden group-hover:border-primary/50 transition-colors">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-success rounded-full border-2 border-background" />
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-card border-border/50 shadow-2xl animate-scale-in">
                <DropdownMenuLabel className="font-display text-base">My Workspace</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem
                  className="cursor-pointer gap-3 p-3 rounded-lg focus:bg-primary/10 transition-colors"
                  onClick={() => navigate('/profile')}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">Profile</span>
                    <span className="text-[10px] text-muted-foreground">Manage your identity</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer gap-3 p-3 rounded-lg focus:bg-primary/10 transition-colors"
                  onClick={() => navigate('/settings')}
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">Settings</span>
                    <span className="text-[10px] text-muted-foreground">App preferences</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem
                  className="cursor-pointer gap-3 p-3 rounded-lg text-destructive focus:bg-destructive/10 focus:text-destructive group"
                  onClick={logout}
                >
                  <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <LogOut className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                  <span className="font-semibold text-sm">Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;


