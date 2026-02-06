
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setIsSubmitted(true);
        toast.success('Reset link sent to your email');
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] left-[20%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />
            </div>

            <div className="w-full max-w-md animate-fade-in">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-luxury shadow-luxury mb-4">
                        <Sparkles className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h1 className="text-3xl font-display font-bold text-foreground mb-2">Reset Password</h1>
                    <p className="text-muted-foreground">We'll help you get back to your tasks</p>
                </div>

                <div className="glass-card p-8 rounded-2xl border border-border/50 shadow-xl relative">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                    {!isSubmitted ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        className="pl-10 bg-background/50 border-border/50 focus:border-primary"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Enter your email and we'll send you a link to reset your password.
                                </p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full btn-luxury h-12 text-base font-semibold group"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Sending Link...
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center gap-2">
                                        Send Reset Link
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                )}
                            </Button>

                            <Link
                                to="/login"
                                title="Back to Login"
                                className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Sign In
                            </Link>
                        </form>
                    ) : (
                        <div className="text-center py-4 space-y-6">
                            <div className="flex justify-center">
                                <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center animate-bounce-in">
                                    <CheckCircle2 className="w-10 h-10 text-success" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-xl font-bold text-foreground">Check your email</h2>
                                <p className="text-muted-foreground">
                                    An email has been sent to <span className="text-foreground font-medium">{email}</span> with instructions to reset your password.
                                </p>
                            </div>
                            <Button
                                onClick={() => navigate('/login')}
                                variant="outline"
                                className="w-full border-border/50"
                            >
                                Return to Login
                            </Button>
                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="text-sm text-primary hover:underline"
                            >
                                Didn't receive the email? Try again
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
