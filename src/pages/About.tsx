import { motion } from 'motion/react';
import { Heart, Target, Eye, ShieldCheck, Award, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  return (
    <div className="pb-24 space-y-24">
      {/* Hero */}
      <section className="bg-slate-900 py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" alt="Hospital" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white">About MediCare Plus</h1>
          <p className="text-xl text-slate-300">Dedicated to providing exceptional healthcare services with a human touch since 2011.</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-blue-600 font-semibold uppercase tracking-wide text-sm">Our Story</h2>
            <h3 className="text-4xl font-bold text-slate-900">A Legacy of Excellence in Healthcare</h3>
          </div>
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p>
              Founded in 2011, MediCare Plus started with a simple vision: to make high-quality healthcare accessible to everyone in our community. Over the past 15 years, we have grown from a small clinic into a multi-specialty hospital.
            </p>
            <p>
              Our journey has been defined by our commitment to innovation, patient safety, and compassionate care. We believe that every patient deserves personalized attention and the best medical treatment available.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-3xl font-bold text-blue-600">15+</div>
              <div className="text-slate-500 text-sm">Years of Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-slate-500 text-sm">Medical Staff</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" 
            alt="Medical Team" 
            className="rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl hidden md:block">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <ShieldCheck size={28} />
              </div>
              <div>
                <div className="font-bold text-slate-900">ISO Certified</div>
                <div className="text-slate-500 text-xs">Quality Standards</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: 'Our Mission', desc: 'To provide compassionate, accessible, and high-quality healthcare services to our community through innovation and excellence.', color: 'blue' },
            { icon: Eye, title: 'Our Vision', desc: 'To be the leading healthcare provider recognized for clinical excellence, patient-centric care, and medical innovation.', color: 'indigo' },
            { icon: Heart, title: 'Our Values', desc: 'Integrity, Compassion, Excellence, and Respect are the pillars that guide every interaction we have with our patients.', color: 'rose' }
          ].map((item, i) => (
            <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-10 space-y-6 text-center">
                <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center bg-${item.color}-50 text-${item.color}-600`}>
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-blue-600 font-semibold uppercase tracking-wide text-sm">Achievements</h2>
          <h3 className="text-4xl font-bold text-slate-900">Recognized for Excellence</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { year: '2015', title: 'Best Hospital Award', desc: 'Awarded by the National Health Council.' },
            { year: '2018', title: 'Innovation Prize', desc: 'For pioneering robotic surgery techniques.' },
            { year: '2021', title: 'Patient Safety Award', desc: 'Zero infection rate for 3 consecutive years.' },
            { year: '2024', title: 'Top Employer', desc: 'Best place to work in the medical sector.' }
          ].map((ach, i) => (
            <div key={i} className="space-y-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div className="text-blue-600 font-bold text-xl">{ach.year}</div>
              <h4 className="font-bold text-slate-900">{ach.title}</h4>
              <p className="text-slate-500 text-sm">{ach.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
