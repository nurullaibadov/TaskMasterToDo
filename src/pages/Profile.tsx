
import React, { useState } from 'react';
import Header from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, User as UserIcon, Mail, Camera, Save, Shield, BadgeCheck } from 'lucide-react';
import { toast } from 'sonner';

const Profile = () => {
    const { user, updateUser, setFaceScanning } = useAuth();
    const { t } = useLanguage();
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [email, setEmail] = useState(user?.email || '');
    const [avatar, setAvatar] = useState(user?.avatar || '');
    const [isUpdating, setIsUpdating] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);
        await updateUser({ fullName, email, avatar });
        setIsUpdating(false);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setAvatar(base64String);
                toast.success('Image uploaded! Don\'t forget to save changes.');
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFaceID = () => {
        setFaceScanning(true);
        // Simulate real biometric scanning steps
        setTimeout(() => toast.info("Analyzing facial features..."), 1000);
        setTimeout(() => toast.info("Verifying security tokens..."), 2000);
        setTimeout(() => {
            setFaceScanning(false);
            toast.success('Identity verified via FaceID');
        }, 4000);
    };

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <Header />

            <main className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    {/* Left Column - Avatar & Quick Info */}
                    <div className="w-full md:w-1/3 flex flex-col items-center gap-6">
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                        <div className="relative group">
                            <div
                                className="w-48 h-48 rounded-3xl bg-secondary border-2 border-border/50 overflow-hidden flex items-center justify-center shadow-2xl relative cursor-pointer"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                {avatar ? (
                                    <img src={avatar} alt={fullName} className="w-full h-full object-cover" />
                                ) : (
                                    <UserIcon className="w-20 h-20 text-muted-foreground" />
                                )}

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Camera className="w-8 h-8 text-white" />
                                </div>
                            </div>

                            <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-luxury border-4 border-background text-primary-foreground">
                                <BadgeCheck className="w-6 h-6" />
                            </div>
                        </div>

                        <div className="text-center">
                            <h2 className="text-2xl font-display font-bold text-foreground">{user?.fullName}</h2>
                            <p className="text-muted-foreground">Premium Member since 2024</p>
                        </div>

                        <Button
                            variant="outline"
                            className="w-full border-primary/30 gap-2 hover:bg-primary/5 rounded-xl h-12"
                            onClick={triggerFaceID}
                        >
                            <Shield className="w-4 h-4 text-primary" />
                            Verify FaceID
                        </Button>
                    </div>

                    {/* Right Column - Edit Form */}
                    <div className="w-full md:w-2/3 glass-card rounded-3xl p-8 border border-border/50 shadow-xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl" />

                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-primary" />
                            </div>
                            <h3 className="text-xl font-display font-bold">Personal Information</h3>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <div className="relative">
                                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="fullName"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="pl-10 bg-background/50 border-border/50 focus:border-primary h-12 rounded-xl"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="pl-10 bg-background/50 border-border/50 focus:border-primary h-12 rounded-xl"
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="btn-luxury w-full h-12 rounded-xl text-base font-semibold"
                                disabled={isUpdating}
                            >
                                {isUpdating ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Saving Changes...
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2">
                                        <Save className="w-4 h-4" />
                                        Save Profile
                                    </div>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Profile;
