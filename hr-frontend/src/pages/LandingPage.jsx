import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, MessageSquare, Clock, Users, CheckCircle, Brain } from 'lucide-react'
import { FeatureCard } from '../components/UIComponents'

export default function LandingPage() {
  const features = [
    {
      icon: Briefcase,
      title: 'Resume Screening (ATS)',
      description: 'Automated resume parsing and candidate scoring using AI-powered algorithms'
    },
    {
      icon: Brain,
      title: 'Technical Interview',
      description: 'Dynamic technical questions tailored to the job role with automated evaluation'
    },
    {
      icon: Users,
      title: 'HR Screening',
      description: 'Comprehensive HR questions covering availability, notice period, and more'
    },
    {
      icon: Clock,
      title: 'Smart Scheduling',
      description: 'Automated interview scheduling with meeting link generation'
    },
    {
      icon: MessageSquare,
      title: 'AI Chatbot',
      description: 'Query candidates information with natural language processing'
    },
    {
      icon: CheckCircle,
      title: 'Dashboard',
      description: 'Real-time candidate tracking and pipeline management'
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8 inline-block px-4 py-2 glass rounded-full border border-indigo-500/30">
            <span className="text-indigo-400 text-sm font-medium">🚀 Powered by AI & LangGraph</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
            AI HR Recruitment Agent
          </h1>

          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Automate your entire hiring pipeline with intelligent resume screening, technical interviews, HR evaluation, and smart scheduling. Process candidates 10x faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/resume-upload" className="btn-primary flex items-center justify-center gap-2">
              Start Screening <ArrowRight size={20} />
            </Link>
            <Link to="/dashboard" className="btn-secondary flex items-center justify-center gap-2">
              View Dashboard
            </Link>
          </div>

          {/* Hero Image/Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-20">
            <div className="card text-center">
              <div className="text-3xl font-bold gradient-text">10x</div>
              <div className="text-sm text-slate-400">Faster Screening</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold gradient-text">95%</div>
              <div className="text-sm text-slate-400">Accuracy Rate</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold gradient-text">24/7</div>
              <div className="text-sm text-slate-400">Automation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">
            Comprehensive Recruitment Platform
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto glass rounded-2xl p-12 border-indigo-500/30 relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-500/5 to-purple-500/5"></div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to revolutionize your hiring?
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Join hundreds of companies using AI to build better teams faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/resume-upload" className="btn-primary flex-1">
              Upload Your First Resume
            </Link>
            <Link to="/chatbot" className="btn-secondary flex-1">
              Try the Chatbot
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
          <p>© 2024 HR Recruitment Agent. Powered by LangGraph & FastAPI.</p>
        </div>
      </footer>
    </div>
  )
}
