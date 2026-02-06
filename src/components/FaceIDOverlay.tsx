
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const FaceIDOverlay = () => {
    const { isFaceScanning, user } = useAuth();

    if (!isFaceScanning) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md"
            >
                <div className="relative w-72 h-72">
                    {/* Animated circular border */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full"
                    />

                    <div className="absolute inset-4 rounded-full border-4 border-primary/20 flex items-center justify-center overflow-hidden">
                        {/* User Avatar Placeholder */}
                        <div className="w-full h-full bg-secondary flex items-center justify-center">
                            {user?.avatar ? (
                                <img src={user.avatar} alt="User" className="w-full h-full object-cover opacity-50" />
                            ) : (
                                <User className="w-32 h-32 text-muted-foreground opacity-20" />
                            )}
                        </div>

                        {/* Scanning Line */}
                        <div className="scan-line" />
                    </div>

                    {/* Icon and Text */}
                    <div className="absolute -bottom-16 left-0 right-0 text-center space-y-2">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="inline-flex items-center gap-2 text-primary font-display font-bold text-xl"
                        >
                            <Scan className="w-6 h-6" />
                            Face ID Scanning...
                        </motion.div>
                        <p className="text-muted-foreground text-sm">Verifying your identity for secure access</p>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default FaceIDOverlay;
