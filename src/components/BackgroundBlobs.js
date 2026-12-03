import React, { useEffect, useRef } from "react";

const initialBlobs = [
  { x: 0.16, y: 0.2, vx: 0.58, vy: 0.34, size: 190, hue: "mint" },
  { x: 0.8, y: 0.18, vx: -0.44, vy: 0.5, size: 150, hue: "blue" },
  { x: 0.78, y: 0.75, vx: -0.48, vy: -0.36, size: 210, hue: "violet" },
  { x: 0.18, y: 0.77, vx: 0.4, vy: -0.44, size: 130, hue: "teal" }
];

const constrainToViewport = (blob, width, height) => {
  const radius = blob.size / 2;

  if (blob.x - radius < 0) {
    blob.x = radius;
    blob.vx = Math.abs(blob.vx);
  }
  if (blob.x + radius > width) {
    blob.x = width - radius;
    blob.vx = -Math.abs(blob.vx);
  }
  if (blob.y - radius < 0) {
    blob.y = radius;
    blob.vy = Math.abs(blob.vy);
  }
  if (blob.y + radius > height) {
    blob.y = height - radius;
    blob.vy = -Math.abs(blob.vy);
  }
};

const resolveBlobCollision = (first, second) => {
  const deltaX = second.x - first.x;
  const deltaY = second.y - first.y;
  const distance = Math.max(Math.hypot(deltaX, deltaY), 0.001);
  const minimumDistance = first.size / 2 + second.size / 2;

  if (distance >= minimumDistance) return;

  const normalX = deltaX / distance;
  const normalY = deltaY / distance;
  const overlap = minimumDistance - distance;
  const firstMass = first.size * first.size;
  const secondMass = second.size * second.size;
  const combinedMass = firstMass + secondMass;

  first.x -= normalX * overlap * (secondMass / combinedMass);
  first.y -= normalY * overlap * (secondMass / combinedMass);
  second.x += normalX * overlap * (firstMass / combinedMass);
  second.y += normalY * overlap * (firstMass / combinedMass);

  const relativeVelocityX = second.vx - first.vx;
  const relativeVelocityY = second.vy - first.vy;
  const velocityAlongNormal = relativeVelocityX * normalX + relativeVelocityY * normalY;

  if (velocityAlongNormal >= 0) return;

  const restitution = 0.96;
  const impulse = (-(1 + restitution) * velocityAlongNormal) / (1 / firstMass + 1 / secondMass);
  const impulseX = impulse * normalX;
  const impulseY = impulse * normalY;

  first.vx -= impulseX / firstMass;
  first.vy -= impulseY / firstMass;
  second.vx += impulseX / secondMass;
  second.vy += impulseY / secondMass;
};

export const BackgroundBlobs = () => {
  const blobRefs = useRef([]);

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const blobs = initialBlobs.map((blob) => ({
      ...blob,
      x: blob.x * width,
      y: blob.y * height
    }));
    const cursor = { x: width / 2, y: height / 3 };
    let frameId;
    let previousTime = performance.now();

    const updateCursor = (event) => {
      cursor.x = event.clientX;
      cursor.y = event.clientY;
    };

    const animate = (time) => {
      const elapsed = Math.min((time - previousTime) / 16.67, 1.5);
      previousTime = time;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const cursorRadius = viewportWidth <= 640
        ? Math.min(viewportWidth * 0.17, 72)
        : Math.min(viewportWidth * 0.09, 120);

      blobs.forEach((blob) => {
        const deltaX = blob.x - cursor.x;
        const deltaY = blob.y - cursor.y;
        const distance = Math.max(Math.hypot(deltaX, deltaY), 0.001);
        const collisionDistance = blob.size / 2 + cursorRadius;

        if (distance < collisionDistance) {
          const normalX = deltaX / distance;
          const normalY = deltaY / distance;
          const overlap = collisionDistance - distance;
          blob.x += normalX * overlap;
          blob.y += normalY * overlap;
          blob.vx += normalX * (0.8 + overlap * 0.018);
          blob.vy += normalY * (0.8 + overlap * 0.018);
        }

        blob.x += blob.vx * elapsed;
        blob.y += blob.vy * elapsed;
        blob.vx *= 0.998;
        blob.vy *= 0.998;
        constrainToViewport(blob, viewportWidth, viewportHeight);
      });

      for (let firstIndex = 0; firstIndex < blobs.length; firstIndex += 1) {
        for (let secondIndex = firstIndex + 1; secondIndex < blobs.length; secondIndex += 1) {
          resolveBlobCollision(blobs[firstIndex], blobs[secondIndex]);
          constrainToViewport(blobs[firstIndex], viewportWidth, viewportHeight);
          constrainToViewport(blobs[secondIndex], viewportWidth, viewportHeight);
        }
      }

      blobs.forEach((blob, index) => {
        const element = blobRefs.current[index];
        if (element) {
          element.style.transform = `translate3d(${blob.x}px, ${blob.y}px, 0) translate(-50%, -50%)`;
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