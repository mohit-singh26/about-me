"use client"

import { useEffect, useRef, useState } from "react"
import { useScroll, useMotionValueEvent, useTransform } from "framer-motion"

interface ScrollyCanvasProps {
    numFrames?: number
}

export default function ScrollyCanvas({ numFrames = 96 }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [images, setImages] = useState<HTMLImageElement[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const { scrollYProgress } = useScroll()

    // Preload images
    useEffect(() => {
        let loadedCount = 0
        const imageUrls: string[] = []
        const isMobile = window.innerWidth < 768

        // If mobile, only load first frame for static hero, or a reduced set.
        // User requested static hero or reduced. Static hero is safer for performance.
        const targetFrames = isMobile ? 1 : numFrames

        // Check filename pattern: ezgif-frame-001.png to 096.png
        for (let i = 1; i <= targetFrames; i++) {
            const paddedIndex = i.toString().padStart(3, "0")
            imageUrls.push(`/sequence/ezgif-frame-${paddedIndex}.png`)
        }

        const loadedImages: HTMLImageElement[] = new Array(targetFrames)

        imageUrls.forEach((url, index) => {
            const img = new Image()
            img.src = url
            img.onload = () => {
                loadedImages[index] = img
                loadedCount++
                if (loadedCount === targetFrames) {
                    setImages(loadedImages)
                    setIsLoading(false)
                }
            }
        })
    }, [numFrames])

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext("2d")
        // Fallback to last frame if index out of bounds (e.g. mobile has only 1 frame)
        const img = images[Math.min(index, images.length - 1)]

        if (!canvas || !ctx || !img) return

        // Clear and calculate cover dimensions
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        const canvasAspect = canvas.width / canvas.height
        const imgAspect = img.width / img.height

        let drawWidth, drawHeight, offsetX, offsetY

        if (canvasAspect > imgAspect) {
            drawWidth = canvas.width
            drawHeight = canvas.width / imgAspect
            offsetX = 0
            offsetY = (canvas.height - drawHeight) / 2
        } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgAspect;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
    }

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth * window.devicePixelRatio
                canvasRef.current.height = window.innerHeight * window.devicePixelRatio
                // Initial draw after resize if images ready
                if (!isLoading && images.length > 0) {
                    // We need current scroll pos to redraw correct frame. 
                    // Simplified: define a current frame ref or just let scroll handler pick it up.
                    // For now, simple standard redraw would require tracking current index.
                }
            }
        }

        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [isLoading, images])


    // Scroll Loop
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (isLoading || images.length === 0) return

        const frameIndex = Math.min(
            numFrames - 1,
            Math.floor(latest * numFrames)
        )
        requestAnimationFrame(() => renderFrame(frameIndex))
    })

    // Initial Paint
    useEffect(() => {
        if (!isLoading && images.length > 0) {
            // Set initial size again to be sure
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth * window.devicePixelRatio
                canvasRef.current.height = window.innerHeight * window.devicePixelRatio
                renderFrame(0)
            }
        }
    }, [isLoading, images])

    if (isLoading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-background z-50 text-foreground">
                Loading...
            </div>
        )
    }

    return (
        <div className="relative w-full" style={{ height: "400vh" }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 size-full object-cover"
                />
            </div>
        </div>
    )
}
