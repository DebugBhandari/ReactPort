import React, { useEffect, useRef } from "react";

const initialBlobs = [
  { x: 0.16, y: 0.2, vx: 0.42, vy: 0.3, size: 210, hue: "mint" },
  { x: 0.8, y: 0.18, vx: -0.32, vy: 0.45, size: 165, hue: "blue" },
  { x: 0.78, y: 0.75, vx: -0.4, vy: -0.28, size: 235, hue: "violet" },
  { x: 0.18, y: 0.77, vx: 0.35, vy: -0.36, size: 145, hue: "teal" }
];

export const BackgroundBlobs = () => {
  const blobRefs = useRef([]);

  useEffect(() => {
    const blobs = initialBlobs.map((blob) => ({ ...blob }));
    const cursor = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    let frameId;
    let previousTime = performance.now();

    const updateCursor = (event) => {
      cursor.x = event.clientX;
      cursor.y = event.clientY;
    };

    const animate = (time) => {
      const elapsed = Math.min((time - previousTime) / 16.67, 2);
      previousTime = time;
      const width = window.innerWidth;
      const height = window.innerHeight;

      blobs.forEach((blob, index) => {
        const positionX = blob.x * width;
        const positionY = blob.y * height;
        const deltaX = positionX - cursor.x;
        const deltaY = positionY - cursor.y;
        const distance = Math.max(Math.hypot(deltaX, deltaY), 1);
        const collisionDistance = blob.size * 0.5 + 145;

        if (distance < collisionDistance) {
          const force = (1 - distance / collisionDistance) * 1.8;
          blob.vx += (deltaX / distance) * force;
          blob.vy += (deltaY / distance) * force;
        }

        blob.vx *= 0.993;
        blob.vy *= 0.993;
        blob.x += (blob.vx * elapsed) / width;
        blob.y += (blob.vy * elapsed) / height;

        const edgeX = blob.size / width;
        const edgeY = blob.size / height;
        if (blob.x < edgeX) { blob.x = edgeX; blob.vx = Math.abs(blob.vx); }
        if (blob.x > 1 - edgeX) { blob.x = 1 - edgeX; blob.vx = -Math.abs(blob.vx); }
        if (blob.y < edgeY) { blob.y = edgeY; blob.vy = Math.abs(blob.vy); }
        if (blob.y > 1 - edgeY) { blob.y = 1 - edgeY; blob.vy = -Math.abs(blob.vy); }

        const element = blobRefs.current[index];
        if (element) {
          element.style.transform = `translate3d(${blob.x * width}px, ${blob.y * height}px, 0) translate(-50%, -50%)`;
        }
      });

      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", updateCursor, { passive: true });
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", updateCursor);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="background-blobs" aria-hidden="true">
      {initialBlobs.map((blob, index) => (
        <span
          className={`physics-blob physics-blob-${blob.hue}`}
          key={blob.hue}
          ref={(element) => { blobRefs.current[index] = element; }}
          style={{ width: blob.size, height: blob.size }}
        />
      ))}
    </div>
  );
};