"use client"

import { useScroll, useTransform, motion, MotionValue } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

interface OverlayProps {
    // If we want to link it to a specific scroll container, otherwise usages default window scroll
    // Given the extensive scroll height, window scroll is easiest for "whole page" scrollytelling
    // But for modularity, let's accept a container ref equivalent or scrollYProgress
    scrollYProgress?: MotionValue<number>
}

// Fallback if no scroll progress provided is to use internal useScroll on window, 
// but since the parent page orchestrates, we'll rely on the passed progress or context.
// Actually, creating a separate component that uses UseScroll on a target is best.

export default function Overlay({ targetRef }: { targetRef: React.RefObject<HTMLElement | null> }) {
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    })

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center items-center text-center">
            <Section opacity={useTransform(scrollYProgress, [0.05, 0.15, 0.25, 0.35], [0, 1, 1, 0])} y={useTransform(scrollYProgress, [0.05, 0.35], [50, -50])}>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Mohit Singh</h1>
                <p className="text-xl md:text-2xl text-muted-foreground mt-4">Creative Developer</p>
            </Section>

            <Section opacity={useTransform(scrollYProgress, [0.30, 0.40, 0.50, 0.60], [0, 1, 1, 0])} y={useTransform(scrollYProgress, [0.30, 0.60], [50, -50])} className="items-start pl-10 md:pl-20">
                <h2 className="text-4xl md:text-6xl font-semibold">I build digital experiences.</h2>
            </Section>

            <Section opacity={useTransform(scrollYProgress, [0.60, 0.70, 0.80, 0.90], [0, 1, 1, 0])} y={useTransform(scrollYProgress, [0.60, 0.90], [50, -50])} className="items-end pr-10 md:pr-20">
                <h2 className="text-4xl md:text-6xl font-semibold">Bridging design & engineering.</h2>
            </Section>
        </div>
    )
}

function Section({ opacity, y, children, className }: { opacity: MotionValue<number>, y: MotionValue<number>, children: React.ReactNode, className?: string }) {
    // We use style to apply motion values directly
    // Absolute positioning to overlap
    return (
        <motion.div
            style={{ opacity, y }}
            className={cn("absolute inset-0 flex flex-col justify-center p-4", className)}
        >
            {children}
        </motion.div>
    )
}
