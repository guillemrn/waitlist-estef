"use client";

import React, { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle, Loader2, AlertCircle, Rocket } from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { submitToMake } from "@/app/actions";

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

export default function WaitlistPage() {
    const [email, setEmail] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [isPending, startTransition] = useTransition();
    const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus(null);

        startTransition(async () => {
            const formData = new FormData();
            formData.append("email", email);
            const result = await submitToMake(formData);
            setStatus(result);
            if (result.success) setEmail("");
        });
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2, // Stagger effect
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.2, 0.65, 0.3, 0.9], // Smooth cubic-bezier
            },
        },
    };

    const glowVariants = {
        breathe: {
            opacity: [0.5, 0.8, 0.5],
            scale: [1, 1.2, 1],
            transition: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
            },
        },
    };

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[var(--color-background)] px-4 sm:px-6">
            {/* Background Aurora Glow */}
            <motion.div
                variants={glowVariants}
                animate="breathe"
                className="pointer-events-none absolute bottom-[-25%] left-1/2 w-[90vw] max-w-[1200px] -translate-x-1/2 aspect-square rounded-full bg-[radial-gradient(circle,rgba(242,217,160,0.4)_0%,transparent_70%)] blur-[60px] sm:blur-[100px]"
            />

            {/* Main Content Container */}
            <motion.main
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
            >
                {/* Top Tag */}
                <motion.div variants={itemVariants} className="mb-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand-gold)]/30 bg-[var(--color-sand-gold)]/5 px-4 py-1.5 backdrop-blur-sm">
                        <Rocket className="h-4 w-4 text-[var(--color-sand-gold)]" />
                        <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-[var(--color-sand-gold)] uppercase">
                            Lanzamiento 2026 | Estefanía García
                        </span>
                    </div>
                </motion.div>

                {/* Hero Section */}
                <motion.div variants={itemVariants} className="mb-6 sm:mb-8 space-y-2 sm:space-y-4">
                    <h1 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[1.1] text-white">
                        La estrategia detrás de las{" "}
                        <span className="block sm:inline font-italic italic text-[var(--color-sand-gold)]">
                            marcas memorables.
                        </span>
                    </h1>
                </motion.div>

                <motion.p
                    variants={itemVariants}
                    className="mb-10 sm:mb-14 max-w-xl text-base sm:text-lg text-[var(--color-champagne)] leading-relaxed font-light"
                >
                    Estamos construyendo el ecosistema definitivo de consultoría estratégica y desarrollo web. Sé el primero en acceder.
                </motion.p>

                {/* Interactive Form */}
                <motion.div variants={itemVariants} className="w-full max-w-md flex flex-col items-center gap-4">
                    <form
                        onSubmit={handleSubmit}
                        className={cn(
                            "group relative flex items-center rounded-full bg-white/5 p-1.5 backdrop-blur-md transition-all duration-300 w-full",
                            isFocused && "ring-1 ring-[var(--color-sand-gold)] shadow-[0_0_20px_rgba(242,217,160,0.15)]",
                            status?.success && "ring-1 ring-green-500/50"
                        )}
                    >
                        <input
                            type="email"
                            placeholder="Tu correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            disabled={isPending || status?.success === true}
                            className="h-12 w-full bg-transparent px-4 sm:px-6 text-sm sm:text-base text-white placeholder-white/40 outline-none disabled:opacity-50"
                        />
                        <motion.button
                            disabled={isPending || status?.success === true}
                            whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
                            whileTap={{ scale: 0.98 }}
                            className="flex h-10 sm:h-12 items-center gap-2 rounded-full bg-[var(--color-sand-gold)] px-6 sm:px-8 text-sm sm:text-base font-bold text-[var(--color-deep-wine)] transition-colors disabled:opacity-80 disabled:cursor-not-allowed"
                        >
                            {isPending ? (
                                <Loader2 className="animate-spin h-5 w-5" />
                            ) : status?.success ? (
                                <CheckCircle className="h-5 w-5" />
                            ) : (
                                <span>Notificarme</span>
                            )}
                        </motion.button>
                    </form>

                    {/* Feedback Message */}
                    <AnimatePresence>
                        {status && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className={cn(
                                    "flex items-center gap-2 text-sm font-medium",
                                    status.success ? "text-green-400" : "text-red-400"
                                )}
                            >
                                {status.success ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                                {status.message}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.main>

            {/* Footer */}
            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-6 right-6 z-10"
            >
                <div className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 backdrop-blur-sm">
                    <Sparkles className="h-3 w-3 text-[var(--color-sand-gold)]" />
                    <span className="text-[10px] font-medium text-white/50">
                        Designed & Developed by{" "}
                        <a
                            href="https://guillermoml.com?ref=estefania"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--color-sand-gold)] hover:underline"
                        >
                            Guillermo
                        </a>
                    </span>
                </div>
            </motion.footer>
        </div>
    );
}
