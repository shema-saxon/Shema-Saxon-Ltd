import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center pt-50 md:pt-50 px-20 text-center">
      <motion.img 
src="/src/assets/profile.png"
        alt="Shema" 
        className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full object-cover mx-auto mb-8 shadow-2xl border-4 border-white dark:border-gray-800 bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      />
      <motion.h1 
        className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Hi, I'm <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">Shema</span>
      </motion.h1>
      <motion.p 
        className="text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 max-w-2xl mb-12 leading-relaxed"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Full Stack Developer crafting amazing digital experiences with React, Node.js & modern tech stack
      </motion.p>
      <motion.div 
        className="flex flex-col sm:flex-row gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <a 
          href="#projects" 
          className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold rounded-2xl text-lg hover:shadow-2xl hover:shadow-purple-500/25 transform hover:-translate-y-2 transition-all duration-300 max-w-md mx-auto"
        >
          View My Work
          <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform duration-300" />
        </a>
        <a 
          href="#contact" 
          className="px-8 py-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-2 border-gray-200 dark:border-gray-700 font-bold rounded-2xl text-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 max-w-md mx-auto shadow-xl hover:shadow-2xl"
        >
          Get In Touch
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;

