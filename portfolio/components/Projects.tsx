"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const projects = [
    {
        title: "Project Alpha",
        category: "Immersive Web",
        description: "WebGL powered landscape with generative audio.",
    },
    {
        title: "Project Beta",
        category: "E-Commerce",
        description: "Next.js headless generic shopify storefront.",
    },
    {
        title: "Project Gamma",
        category: "Three.js",
        description: "Interactive 3D product configurator for automotive.",
    },
]

export default function Projects() {
    return (
        <section className="relative w-full min-h-screen z-20 bg-background py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-12"
                >
                    Selected Works
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function ProjectCard({ project, index }: { project: any, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
        >
            <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:border-white/20 transition-colors group overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                    <CardDescription>{project.category}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{project.description}</p>
                    {/* Placeholder for 3D Icon or Visual */}
                    <div className="mt-6 h-32 w-full bg-black/20 rounded-md flex items-center justify-center text-xs text-muted-foreground/50">
                        <span className="group-hover:scale-105 transition-transform">Preview Image</span>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}
