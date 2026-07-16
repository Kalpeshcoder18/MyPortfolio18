import { useState } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function ThreeDProjectCards() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: 'TaskFlow',
      subtitle: 'Project Management',
      description: 'Real-time collaboration platform with drag-and-drop kanban boards, team workspaces, and smart notifications.',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      github: 'https://github.com/kalpeshpaliwal/taskflow',
      demo: 'https://taskflow-demo.vercel.app',
      gradient: 'from-blue-600 to-cyan-600',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=400&fit=crop'
    },
    {
      title: 'DevConnect',
      subtitle: 'Developer Community',
      description: 'Social platform for developers to share code, ask questions, and collaborate with syntax highlighting and profiles.',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      github: 'https://github.com/kalpeshpaliwal/devconnect',
      demo: 'https://devconnect-demo.vercel.app',
      gradient: 'from-purple-600 to-pink-600',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop'
    },
    {
      title: 'WeatherNow',
      subtitle: 'Real-Time Forecast',
      description: 'Beautiful weather app with accurate forecasts, location search, 7-day predictions, and stunning visualizations.',
      technologies: ['React', 'TypeScript', 'Tailwind', 'API'],
      github: 'https://github.com/kalpeshpaliwal/weathernow',
      demo: 'https://weathernow-demo.netlify.app',
      gradient: 'from-cyan-600 to-blue-600',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=400&fit=crop'
    },
    {
      title: 'SmartExpense',
      subtitle: 'Budget Tracker',
      description: 'Personal finance tool with expense categorization, monthly budgets, interactive charts, and spending insights.',
      technologies: ['Vue.js', 'Firebase', 'Chart.js'],
      github: 'https://github.com/kalpeshpaliwal/smartexpense',
      demo: 'https://smartexpense-demo.web.app',
      gradient: 'from-green-600 to-emerald-600',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop'
    },
    {
      title: 'CodeSnippet',
      subtitle: 'Snippet Manager',
      description: 'Save and organize code snippets with tagging, search, syntax highlighting for 20+ languages, and export.',
      technologies: ['React', 'Express', 'MySQL'],
      github: 'https://github.com/kalpeshpaliwal/codesnippet',
      demo: 'https://codesnippet-demo.herokuapp.com',
      gradient: 'from-orange-600 to-red-600',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
    },
    {
      title: 'FitTrack',
      subtitle: 'Workout Logger',
      description: 'Track fitness journey with workout logging, progress photos, goal setting, and personalized recommendations.',
      technologies: ['React Native', 'Firebase', 'Redux'],
      github: 'https://github.com/kalpeshpaliwal/fittrack',
      demo: 'https://expo.dev/@kalpesh/fittrack',
      gradient: 'from-pink-600 to-rose-600',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=400&fit=crop'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Hover to experience the 3D effect 🚀
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  perspective: 1000
                }}
              >
                <motion.div
                  animate={{
                    rotateX: isHovered ? 5 : 0,
                    rotateY: isHovered ? 5 : 0,
                    scale: isHovered ? 1.05 : 1
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    transformStyle: "preserve-3d"
                  }}
                >
                  <Card className="relative h-full overflow-hidden bg-slate-900 border-slate-700 hover:border-slate-600 transition-all group">
                    {/* Image with Overlay */}
                    <div className="relative h-48 overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        animate={{
                          scale: isHovered ? 1.1 : 1
                        }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} mix-blend-multiply`}
                        animate={{
                          opacity: isHovered ? 0.7 : 0.3
                        }}
                      />
                      
                      {/* Floating Badge */}
                      <motion.div
                        className="absolute top-4 right-4"
                        animate={{
                          y: isHovered ? -5 : 0,
                          rotate: isHovered ? 5 : 0
                        }}
                      >
                        <Badge className={`bg-gradient-to-r ${project.gradient} border-0 text-white`}>
                          <Eye className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="mb-3">
                        <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                        <p className="text-sm text-cyan-400">{project.subtitle}</p>
                      </div>

                      <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                          >
                            <Badge variant="secondary" className="text-xs bg-slate-800 text-slate-300 border-slate-700">
                              {tech}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1"
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-slate-600 text-slate-300 hover:bg-slate-800"
                            asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Code
                            </a>
                          </Button>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1"
                        >
                          <Button
                            size="sm"
                            className={`w-full bg-gradient-to-r ${project.gradient} hover:opacity-90 border-0`}
                            asChild
                          >
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Live
                            </a>
                          </Button>
                        </motion.div>
                      </div>
                    </div>

                    {/* Glow Effect */}
                    <motion.div
                      className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity -z-10`}
                      animate={{
                        opacity: isHovered ? 0.3 : 0
                      }}
                    />
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
