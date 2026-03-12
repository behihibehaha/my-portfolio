import { motion } from 'framer-motion';

export default function FloatingShapes() {
  const shapes = [
    { size: 300, x: '10%', y: '20%', duration: 20, delay: 0, opacity: 0.08 },
    { size: 200, x: '80%', y: '10%', duration: 25, delay: 2, opacity: 0.06 },
    { size: 150, x: '70%', y: '60%', duration: 18, delay: 1, opacity: 0.07 },
    { size: 250, x: '20%', y: '70%', duration: 22, delay: 3, opacity: 0.05 },
    { size: 100, x: '50%', y: '40%', duration: 15, delay: 0.5, opacity: 0.09 },
    { size: 180, x: '90%', y: '80%', duration: 28, delay: 1.5, opacity: 0.04 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: `radial-gradient(circle, rgba(255, 107, 107, ${shape.opacity}) 0%, transparent 70%)`,
          }}
          animate={{
            y: [0, -30, 0, 30, 0],
            x: [0, 20, 0, -20, 0],
            scale: [1, 1.1, 1, 0.9, 1],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Geometric lines */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.line
          x1="0%"
          y1="30%"
          x2="100%"
          y2="70%"
          stroke="rgba(255, 107, 107, 0.05)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: 'easeInOut' }}
        />
        <motion.line
          x1="100%"
          y1="20%"
          x2="0%"
          y2="80%"
          stroke="rgba(255, 107, 107, 0.04)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
        />
      </svg>
    </div>
  );
}
