import { motion } from 'framer-motion';

const skills = [
  { name: 'React', level: '90%', color: 'from-blue-500 to-cyan-500' },
  { name: 'JavaScript', level: '95%', color: 'from-yellow-400 to-orange-500' },
  { name: 'Node.js', level: '85%', color: 'from-green-500 to-emerald-500' },
  { name: 'Tailwind CSS', level: '90%', color: 'from-purple-500 to-pink-500' },
  { name: 'MongoDB', level: '80%', color: 'from-emerald-500 to-teal-500' },
  { name: 'Next.js', level: '75%', color: 'from-gray-500 to-gray-700' },
  { name: 'TypeScript', level: '70%', color: 'from-indigo-500 to-violet-500' },
  { name: 'Git', level: '90%', color: 'from-orange-400 to-red-500' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          className="text-center mb-32"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-8">
            Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-white/20 dark:border-gray-700/50 shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 hover:bg-white dark:hover:bg-gray-800"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{skill.name}</h3>
                <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">{skill.level}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 group-hover:h-4 transition-all duration-300 overflow-hidden shadow-inner">
                <motion.div 
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-lg`}
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  viewport={{ margin: "-100px" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

