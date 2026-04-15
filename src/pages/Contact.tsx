import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="pb-24 space-y-24">
      {/* Hero */}
      <section className="bg-slate-50 py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900">Get in Touch</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">Have questions? We're here to help. Contact our team for any inquiries or support.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Contact Information</h2>
            <p className="text-slate-500">Reach out to us through any of these channels.</p>
          </div>

          <div className="space-y-6">
            {[
              { icon: Phone, title: 'Phone', detail: '+1 (555) 123-4567', sub: 'Mon-Fri from 8am to 6pm' },
              { icon: Mail, title: 'Email', detail: 'info@medicareplus.com', sub: 'Online support 24/7' },
              { icon: MapPin, title: 'Office', detail: '123 Medical Drive', sub: 'Health City, HC 45678' },
              { icon: Clock, title: 'Hours', detail: 'Open 24/7', sub: 'For emergency services' }
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                  <item.icon size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">{item.title}</div>
                  <div className="text-blue-600 font-medium">{item.detail}</div>
                  <div className="text-slate-400 text-xs mt-1">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2rem]">
            <CardContent className="p-8 md:p-12 space-y-8">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-slate-900 flex items-center space-x-3">
                  <MessageSquare className="text-blue-600" size={32} />
                  <span>Send us a Message</span>
                </h3>
                <p className="text-slate-500">We'll respond to your inquiry within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="John" required className="py-6 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" required className="py-6 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="py-6 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="How can we help you?" required className="py-6 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your message here..." rows={6} required className="rounded-xl" />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-7 rounded-xl text-lg font-bold flex items-center justify-center space-x-2">
                  <span>Send Message</span>
                  <Send size={20} />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[450px] bg-slate-200 rounded-[3rem] overflow-hidden relative group">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" 
            alt="Map Placeholder" 
            className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl text-center space-y-4 max-w-sm border border-white/50">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg shadow-blue-200">
                <MapPin size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Location</h3>
              <p className="text-slate-600">123 Medical Drive, Health City, HC 45678</p>
              <Button variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50">Open in Google Maps</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
