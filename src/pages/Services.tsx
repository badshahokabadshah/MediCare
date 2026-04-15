import { motion } from 'motion/react';
import { SERVICES } from '@/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Brain, 
  Baby, 
  Bone, 
  User, 
  Eye, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const iconMap: any = {
  Heart,
  Brain,
  Baby,
  Bone,
  User,
  Eye
};

export default function Services() {
  return (
    <div className="pb-24 space-y-24">
      {/* Hero */}
      <section className="bg-blue-600 py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mt-48 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mb-48 blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white">Our Medical Services</h1>
          <p className="text-xl text-blue-100">World-class healthcare across multiple specialties, delivered with compassion.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-none shadow-xl shadow-slate-100 hover:shadow-2xl transition-all group overflow-hidden">
                  <div className="h-56 overflow-hidden relative">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-blue-600/20 group-hover:bg-blue-600/0 transition-colors" />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-lg">
                      <Icon size={24} />
                    </div>
                  </div>
                  <CardContent className="p-8 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                    <div className="space-y-3">
                      {['Expert Specialists', 'Advanced Diagnostics', 'Personalized Care'].map((item, j) => (
                        <div key={j} className="flex items-center space-x-2 text-sm text-slate-500">
                          <CheckCircle2 size={16} className="text-green-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <Link to="/booking">
                      <Button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center space-x-2">
                        <span>Book Consultation</span>
                        <ArrowRight size={18} />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold leading-tight">State-of-the-Art Facilities for Your Well-being</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              We invest in the latest medical technologies to ensure our patients receive the most accurate diagnoses and effective treatments available today.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                '24/7 Emergency Care',
                'Advanced Lab Services',
                'Robotic Surgery Unit',
                'Intensive Care Unit (ICU)',
                'Digital Radiology',
                'Pharmacy Services'
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" 
              alt="Medical Tech" 
              className="rounded-3xl shadow-2xl opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-blue-600/10 rounded-3xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
