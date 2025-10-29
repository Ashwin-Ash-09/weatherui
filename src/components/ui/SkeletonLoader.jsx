import { motion } from 'framer-motion';

const SkeletonLoader = () => {
  return (
    <div className="w-full">
      <motion.div
        className="bg-theme-dynamic-glassmorphic rounded-3xl shadow-2xl text-center p-4 sm:p-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-white/10 rounded-full animate-pulse mb-4"></div>
        <div className="h-5 sm:h-6 bg-white/10 rounded animate-pulse mb-2 w-3/4 mx-auto"></div>
        <div className="h-10 sm:h-12 bg-white/10 rounded animate-pulse mb-2 w-1/2 mx-auto"></div>
        <div className="h-4 bg-white/10 rounded animate-pulse mb-4 sm:mb-6 w-2/3 mx-auto"></div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="h-5 sm:h-6 bg-white/10 rounded animate-pulse"></div>
          <div className="h-5 sm:h-6 bg-white/10 rounded animate-pulse"></div>
          <div className="h-5 sm:h-6 bg-white/10 rounded animate-pulse col-span-2"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default SkeletonLoader;
