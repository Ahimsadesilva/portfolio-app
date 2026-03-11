"use client";
import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Section 1: 0% to 20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -150]); // parallax up

  // Section 2: 25% to 55%
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.55], [100, -100]); // parallax up

  // Section 3: 55% to 85%
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.8, 0.9], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.9], [100, -100]); // parallax up

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Section 1 */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white text-center tracking-tighter">
          Ahimsa De silva. <br/><span className="text-neutral-400">IT Consultant.</span>
        </h1>
      </motion.div>

      {/* Section 2 */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="absolute left-8 md:left-32 top-1/2 -translate-y-1/2"
      >
        <h2 className="text-4xl md:text-6xl font-semibold text-white max-w-lg leading-tight tracking-tight">
          Application Support<br/>& System Admin.
        </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="absolute right-8 md:right-32 top-1/2 -translate-y-1/2 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-semibold text-white max-w-lg ml-auto leading-tight tracking-tight">
          Automating workflows,<br/>improving efficiency.
        </h2>
      </motion.div>
    </div>
  );
}
