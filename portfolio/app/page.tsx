"use client"

import { useRef } from "react"
import ScrollyCanvas from "@/components/ScrollyCanvas"
import Overlay from "@/components/Overlay"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <main className="flex flex-col min-h-screen bg-background">
      {/* Scrollytelling Section */}
      <div ref={containerRef} className="relative">
        <ScrollyCanvas numFrames={96} />
        <Overlay targetRef={containerRef} />
      </div>

      {/* Skills Section */}
      <Skills />

      {/* Projects Section */}
      <Projects />

      {/* Footer / Contact */}
      <footer className="py-20 text-center text-muted-foreground text-sm z-20">
        <p>&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
      </footer>
    </main>
  );
}
