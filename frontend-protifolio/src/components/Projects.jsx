import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
// Ubu buryo buzana amashusho yose nta kosa rishobora kuzamo
import * as Lucide from 'lucide-react';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/projects');
        setProjects(res.data);
      } catch (err) {
        setError('Failed to load projects');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-purple-600"></div>
    </div>
  );

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 dark:text-white">Projects</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project._id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <div className="aspect-video mb-4 overflow-hidden rounded-xl bg-gray-100">
                {project.image && <img src={project.image} alt={project.title} className="w-full h-full object-cover" />}
              </div>
              <h3 className="text-xl font-bold mb-2 dark:text-white">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
              
              <div className="flex gap-4">
                {/* Hano dukoresheje Lucide.Github aho kuba Github gusa */}
                <a href={project.github} className="flex items-center gap-2 text-purple-600">
                  <Lucide.Github size={20} /> Code
                </a>
                <a href={project.live} className="flex items-center gap-2 text-pink-600">
                  <Lucide.Eye size={20} /> Live
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;