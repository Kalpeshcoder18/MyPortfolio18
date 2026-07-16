import { Code2, Database, Globe, Smartphone, Server, Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Globe,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML/CSS', 'JavaScript']
    },
    {
      title: 'Backend Development',
      icon: Server,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      skills: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL']
    },
    {
      title: 'Database',
      icon: Database,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Redis']
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      skills: ['React Native', 'Flutter', 'Android', 'iOS']
    },
    {
      title: 'Programming Languages',
      icon: Code2,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go']
    },
    {
      title: 'Tools & Others',
      icon: Wrench,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Figma', 'Linux']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${category.bgColor}`}>
                        <Icon className={`w-5 h-5 ${category.color}`} />
                      </div>
                      <span className="text-lg">{category.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <Badge 
                          key={i} 
                          variant="secondary"
                          className="text-sm hover:bg-slate-200 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
