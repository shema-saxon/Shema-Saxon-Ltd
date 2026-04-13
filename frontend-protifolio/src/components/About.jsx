import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-4 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        className="text-center mb-32"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-8">
          About Me
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
      </motion.div>

      <motion.div 
        className="grid md:grid-cols-2 gap-16 items-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ margin: "-100px" }}
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: "-100px" }}
          className="space-y-6"
        >
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white">
            Passionate Full Stack Developer
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            I create stunning digital experiences that delight users and drive results. 
            From pixel-perfect UI/UX to robust backend APIs, I build complete solutions that scale.
          </p>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Currently mastering React ecosystem, Node.js, MongoDB, and cloud technologies to deliver enterprise-grade applications.
          </p>
          <div className="flex gap-4 mt-8">
            <a 
              href="https://github.com/shema_saxon" 
              className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/shema-saxon-1799633b1/" 
              className="px-8 py-3 border-2 border-gray-200 dark:border-gray-700 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: "-100px" }}
          className="space-y-6"
        >
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-8 rounded-3xl shadow-xl border border-purple-200/50 dark:border-purple-800/50 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                <span className="text-2xl font-bold text-white">3+</span>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Years Experience</h4>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-8 rounded-3xl shadow-xl border border-blue-200/50 dark:border-blue-800/50 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                <span className="text-2xl font-bold text-white">50+</span>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Projects</h4>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
