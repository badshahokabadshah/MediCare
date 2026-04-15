import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Activity, 
  Award, 
  ArrowRight, 
  CheckCircle2,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SERVICES, TESTIMONIALS } from '@/constants';

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hospital Hallway" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1 text-blue-400 text-sm font-medium">
              <Activity size={16} />
              <span>Leading Healthcare in the Region</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Your Health is Our <span className="text-blue-500">First Priority</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-lg">
              MediCare Plus provides world-class medical services with state-of-the-art technology and a team of compassionate experts dedicated to your well-being.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl flex items-center space-x-2">
                  <span>Book Appointment</span>
                  <Calendar size={20} />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                  Explore Services
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-white">25k+</div>
                <div className="text-slate-400 text-sm">Happy Patients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">150+</div>
                <div className="text-slate-400 text-sm">Expert Doctors</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">15+</div>
                <div className="text-slate-400 text-sm">Years Excellence</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Users, title: 'Expert Doctors', desc: 'Our team consists of world-renowned specialists across all medical fields.' },
            { icon: Activity, title: 'Modern Equipment', desc: 'We use the latest medical technology for accurate diagnosis and treatment.' },
            { icon: Award, title: 'Quality Care', desc: 'Accredited healthcare services focused on patient safety and satisfaction.' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-200/50 transition-all group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Our Services</h2>
            <h3 className="text-4xl font-bold text-slate-900">Comprehensive Medical Solutions</h3>
            <p className="text-slate-600">We offer a wide range of specialized medical services to meet all your healthcare needs under one roof.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all group">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white font-bold text-xl">{service.title}</div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <p className="text-slate-600 text-sm line-clamp-2">{service.description}</p>
                    <Link to="/services" className="text-blue-600 font-semibold text-sm flex items-center space-x-1 hover:space-x-2 transition-all">
                      <span>Learn More</span>
                      <ArrowRight size={16} />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Testimonials</h2>
          <h3 className="text-4xl font-bold text-slate-900">What Our Patients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-slate-100 shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-8 space-y-6">
                  <div className="flex space-x-1 text-yellow-400">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-700 italic leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center space-x-4 pt-4 border-t border-slate-50">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <div className="font-bold text-slate-900">{t.name}</div>
                      <div className="text-slate-500 text-xs">Patient</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[2rem] p-12 md:p-20 text-center text-white space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <h2 className="text-4xl md:text-5xl font-bold relative z-10">Ready to Prioritize Your Health?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto relative z-10">
            Join thousands of satisfied patients who trust MediCare Plus for their healthcare needs. Book your appointment today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/booking">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-10 py-6 text-lg rounded-xl font-bold">
                Book Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 px-10 py-6 text-lg rounded-xl">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
