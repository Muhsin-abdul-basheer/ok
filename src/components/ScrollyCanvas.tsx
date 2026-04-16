'use client';
import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 120;
const PRELOAD_BATCH = 20;

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const preloadNextBatch = (startIndex: number) => {
      const endIndex = Math.min(startIndex + PRELOAD_BATCH, FRAME_COUNT);
      for (let i = startIndex; i < endIndex; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/sequence/frame_${paddedIndex}_delay-0.066s.png`;
        img.onload = () => {
          loadedImages[i] = img;
          loadedCount++;
          // When current batch finishes, trigger next batch
          // We don't strictly require sequential loading inside the batch, but batches are fired sequentially.
          if (loadedCount === endIndex && endIndex < FRAME_COUNT) {
            preloadNextBatch(endIndex);
          } else if (loadedCount === FRAME_COUNT) {
            setImages(loadedImages);
          }
        };
      }
    };

    preloadNextBatch(0);

    // Initial draw for frame 0 before the whole batch might be ready
    const img0 = new Image();
    img0.src = `/sequence/frame_000_delay-0.066s.png`;
    img0.onload = () => {
      loadedImages[0] = img0;
      setImages([...loadedImages]); 
      drawFrame(img0);
    };
    
    return () => {
      // Cleanup if needed
    };
  }, []);

  const drawFrame = (img: HTMLImageElement | undefined) => {
    if (!img || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // object-fit: cover implementation on canvas
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;
    const ir = iw / ih;
    const cr = cw / ch;

    let renderW, renderH, x, y;
    if (cr > ir) {
      // canvas is wider than image aspect
      renderW = cw;
      renderH = cw / ir;
      x = 0;
      y = (ch - renderH) / 2;
    } else {
      // canvas is taller than image aspect
      renderW = ch * ir;
      renderH = ch;
      x = (cw - renderW) / 2;
      y = 0;
    }
    
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, x, y, renderW, renderH);
  };

  useMotionValueEvent(frameIndex, 'change', (latest) => {
    if (images.length > 0) {
      const idx = Math.floor(latest);
      // Failsafe in case some image in middle isn't loaded yet
      if (images[idx]) {
        drawFrame(images[idx]);
      }
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // redraw current frame on resize
        if (images.length > 0) {
          drawFrame(images[Math.floor(frameIndex.get())]);
        }
      }
    };
    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        <canvas
          ref={canvasRef}
          className="block w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10 pointer-events-none" />
      </div>
    </div>
  );
}
