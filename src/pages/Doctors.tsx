import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, Calendar, ArrowRight, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Doctor } from '@/types';

export default function Doctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      });
  }, []);

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-24 space-y-16">
      {/* Hero */}
      <section className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Find Your Specialist</h1>
            <p className="text-slate-600 max-w-2xl mx-auto">Our team of world-class doctors is here to provide you with the best medical care and expertise.</p>
          </div>
          
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <Input 
              placeholder="Search by name or specialty..." 
              className="pl-12 py-7 rounded-2xl border-none shadow-xl shadow-slate-200/50 text-lg focus-visible:ring-blue-600"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-96 bg-slate-100 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <div className="text-slate-400 text-6xl">😕</div>
            <h3 className="text-2xl font-bold text-slate-900">No doctors found</h3>
            <p className="text-slate-500">Try adjusting your search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDoctors.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="border-none shadow-lg hover:shadow-2xl transition-all group overflow-hidden rounded-3xl">
                  <div className="h-64 overflow-hidden relative">
                    <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-blue-600 border-none backdrop-blur-sm">
                        {doc.experience} Exp
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{doc.name}</h3>
                      <p className="text-blue-600 font-medium text-sm">{doc.specialty}</p>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      <span className="text-slate-400 text-xs ml-2">(48 Reviews)</span>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-50">
                      <div className="flex items-center text-xs text-slate-500 space-x-2">
                        <Calendar size={14} />
                        <span>Available: {doc.availability.join(', ')}</span>
                      </div>
                      <div className="flex items-center text-xs text-slate-500 space-x-2">
                        <MapPin size={14} />
                        <span>Main Branch, Floor 3</span>
                      </div>
                    </div>

                    <Link to="/booking">
                      <Button className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center space-x-2">
                        <span>Book Appointment</span>
                        <ArrowRight size={16} />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Join Our Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[2.5rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full -ml-32 -mt-32 blur-3xl" />
          <div className="space-y-6 max-w-xl relative z-10">
            <h2 className="text-4xl font-bold">Are you a medical professional?</h2>
            <p className="text-slate-400 text-lg">Join our team of experts and help us provide the best healthcare services to our community.</p>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl">Join Our Team</Button>
          </div>
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=600" 
              alt="Medical Team" 
              className="rounded-3xl shadow-2xl w-full max-w-sm"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
