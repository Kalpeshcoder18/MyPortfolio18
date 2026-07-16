import { GraduationCap, Award, Code, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function Journey() {
  const milestones = [
    {
      year: '2022',
      title: 'Started BTech in Computer Science',
      description: 'Embarked on my engineering journey with a passion for technology. Dove deep into programming fundamentals, data structures, and algorithm design.',
      icon: GraduationCap,
      color: 'text-blue-600'
    },
    {
      year: '2023',
      title: 'Built My First Full-Stack App',
      description: 'Created an e-commerce platform using React and Node.js. Learned about RESTful APIs, database design with MongoDB, and user authentication.',
      icon: Code,
      color: 'text-green-600'
    },
    {
      year: '2024',
      title: 'Hackathons & Competitions',
      description: 'Participated in multiple college hackathons, secured top positions, and collaborated with talented peers. Explored ML, AI integration, and cloud deployment.',
      icon: Award,
      color: 'text-purple-600'
    },
    {
      year: '2025-26',
      title: 'Advanced Learning & Open Source',
      description: 'Mastering modern frameworks like Next.js and TypeScript. Contributing to open-source projects and preparing for industry internships and opportunities.',
      icon: BookOpen,
      color: 'text-orange-600'
    }
  ];

  return (
    <section id="journey" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            My BTech Journey
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From curious beginner to confident developer - A timeline of growth, learning, and real-world projects
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-slate-100 ${milestone.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-slate-500 mb-1">
                        {milestone.year}
                      </div>
                      <CardTitle className="text-xl mb-2">
                        {milestone.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {milestone.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}