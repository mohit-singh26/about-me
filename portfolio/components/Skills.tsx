"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Code, Video, Image as ImageIcon, Clapperboard } from "lucide-react"

const skills = [
    {
        name: "Python",
        icon: Code,
        color: "from-blue-500/20 to-yellow-500/20",
        border: "group-hover:border-blue-500/50"
    },
    {
        name: "Premiere Pro",
        icon: Video,
        color: "from-purple-900/20 to-purple-600/20",
        border: "group-hover:border-purple-500/50"
    },
    {
        name: "Photoshop",
        icon: ImageIcon,
        color: "from-blue-900/20 to-blue-600/20",
        border: "group-hover:border-blue-500/50"
    },
    {
        name: "After Effects",
        icon: Clapperboard,
        color: "from-indigo-900/20 to-purple-800/20",
        border: "group-hover:border-indigo-500/50"
    },
]

export default function Skills() {
    return (
        <section className="w-full py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h3 className="text-xl font-medium text-muted-foreground mb-8">Core Competencies</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <SkillCard key={index} skill={skill} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function SkillCard({ skill }: { skill: any }) {
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXStart = useSpring(x, { stiffness: 300, damping: 20 })
    const mouseYStart = useSpring(y, { stiffness: 300, damping: 20 })

    const rotateX = useTransform(mouseYStart, [-0.5, 0.5], [12, -12])
    const rotateY = useTransform(mouseXStart, [-0.5, 0.5], [-12, 12])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top
        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5
        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    const Icon = skill.icon

    return (
        <div style={{ perspective: 1000 }} className="h-32 md:h-40 w-full">
            <motion.div
                style={{ rotateX, rotateY }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`group relative w-full h-full rounded-xl border border-white/5 bg-gradient-to-br ${skill.color} backdrop-blur-md flex flex-col items-center justify-center cursor-pointer transition-colors ${skill.border}`}
            >
                <div className="mb-2 p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                    <Icon className="w-8 h-8 text-foreground/80 group-hover:text-foreground" />
                </div>
                <span className="text-sm font-medium tracking-wide text-muted-foreground group-hover:text-foreground transition-colors">{skill.name}</span>
            </motion.div>
        </div>
    )
}
