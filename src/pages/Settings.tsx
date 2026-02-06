
import React from 'react';
import Header from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
    Bell,
    Shield,
    Moon,
    Languages,
    Eye,
    Lock,
    Smartphone,
    Sparkles,
    ChevronRight,
    ExternalLink
} from 'lucide-react';

const Settings = () => {
    const { t } = useLanguage();
    const { user } = useAuth();

    const settingsSections = [
        {
            title: 'Appearance',
            icon: <Moon className="w-5 h-5 text-indigo-500" />,
            items: [
                { label: 'Dark Mode', description: 'Enable high-contrast luxury dark theme', type: 'switch', default: true },
                { label: 'Glassmorphism', description: 'Enhanced transparency effects', type: 'switch', default: true },
            ]
        },
        {
            title: 'Notifications',
            icon: <Bell className="w-5 h-5 text-amber-500" />,
            items: [
                { label: 'Task Reminders', description: 'Get notified before tasks are due', type: 'switch', default: true },
                { label: 'Productivity Reports', description: 'Weekly digest of your progress', type: 'switch', default: false },
            ]
        },
        {
            title: 'Privacy & Security',
            icon: <Shield className="w-5 h-5 text-emerald-500" />,
            items: [
                { label: 'FaceID Verification', description: 'Require FaceID for sensitive actions', type: 'switch', default: true },
                { label: 'Two-Factor Auth', description: 'Additional layer of account security', type: 'button', text: 'Setup' },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-background pb-20">
            <Header />

            <main className="container mx-auto px-4 py-12 max-w-3xl">
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl font-display font-bold mb-2">Settings</h1>
                    <p className="text-muted-foreground">Customize your TaskMaster Pro experience</p>
                </div>

                <div className="space-y-6">
                    {settingsSections.map((section, idx) => (
                        <div key={idx} className="glass-card rounded-3xl border border-border/50 shadow-xl overflow-hidden animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                            <div className="bg-secondary/30 p-4 flex items-center gap-3 border-b border-border/50">
                                <div className="p-2 rounded-xl bg-background/50 border border-border/50">
                                    {section.icon}
                                </div>
                                <h2 className="font-display font-bold text-lg">{section.title}</h2>
                            </div>

                            <div className="divide-y divide-border/30">
                                {section.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="p-6 flex items-center justify-between hover:bg-secondary/10 transition-colors">
                                        <div className="space-y-1">
                                            <p className="font-semibold text-foreground">{item.label}</p>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                        </div>

                                        {item.type === 'switch' ? (
                                            <Switch defaultChecked={item.default} />
                                        ) : (
                                            <Button variant="outline" className="rounded-xl border-border/50 text-xs px-4 h-8">
                                                {item.text}
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Luxury Subscription Badge */}
                    <div className="glass-card rounded-3xl p-8 border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden mt-10">
                        <div className="absolute top-0 right-0 p-4">
                            <Sparkles className="w-20 h-20 text-primary/10 -rotate-12" />
                        </div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold mb-4">
                                    PRO MEMBER
                                </div>
                                <h3 className="text-2xl font-display font-bold mb-2">Elite Workspace</h3>
                                <p className="text-muted-foreground">Your premium experience expires on Jan 2027</p>
                            </div>
                            <Button className="btn-luxury h-12 px-8 rounded-xl shrink-0">
                                Manage Billing
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Settings;
