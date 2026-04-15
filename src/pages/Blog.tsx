import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Calendar, User, ArrowRight, PlusCircle, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Blog as BlogType, User as UserType } from '@/types';

export default function Blog({ user }: { user: UserType | null }) {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newBlog, setNewBlog] = useState({ title: '', content: '', image: '' });

  useEffect(() => {
    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      });
  }, []);

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const res = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newBlog,
          author: user.name
        })
      });

      if (res.ok) {
        const data = await res.json();
        setBlogs([data, ...blogs]);
        setIsDialogOpen(false);
        setNewBlog({ title: '', content: '', image: '' });
        toast.success('Blog post published!');
      }
    } catch (err) {
      toast.error('Failed to publish blog');
    }
  };

  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pb-24 space-y-16">
      {/* Hero */}
      <section className="bg-slate-900 py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=2000" alt="Health Blog" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white">Health & Wellness Blog</h1>
          <p className="text-xl text-slate-300">Stay informed with the latest medical insights, health tips, and wellness advice from our experts.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="w-full max-w-md relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <Input 
                placeholder="Search articles..." 
                className="pl-12 py-6 bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus-visible:ring-blue-500 rounded-xl"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {user?.role === 'doctor' && (
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl flex items-center space-x-2">
                    <PlusCircle size={20} />
                    <span>Write Article</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Article</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleCreateBlog} className="space-y-6 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Article Title</Label>
                      <Input 
                        id="title" 
                        required 
                        value={newBlog.title}
                        onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image">Image URL (Optional)</Label>
                      <Input 
                        id="image" 
                        placeholder="https://example.com/image.jpg"
                        value={newBlog.image}
                        onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="content">Content</Label>
                      <Textarea 
                        id="content" 
                        rows={8} 
                        required
                        value={newBlog.content}
                        onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Publish Article</Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-[500px] bg-slate-100 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {filteredBlogs.map((blog, i) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Card className="border-none shadow-xl shadow-slate-100 hover:shadow-2xl transition-all overflow-hidden rounded-[2rem]">
                  <div className="h-72 overflow-hidden relative">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 flex items-center space-x-4 text-white">
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar size={16} className="text-blue-400" />
                        <span>{blog.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <User size={16} className="text-blue-400" />
                        <span>{blog.author}</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-10 space-y-6">
                    <h2 className="text-3xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {blog.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed line-clamp-3">
                      {blog.content}
                    </p>
                    <div className="flex items-center space-x-2 text-blue-600 font-bold group-hover:space-x-4 transition-all">
                      <span>Read Full Article</span>
                      <ArrowRight size={20} />
                    </div>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center text-white space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl" />
          <h2 className="text-4xl font-bold relative z-10">Subscribe to Our Newsletter</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto relative z-10">
            Get the latest health tips and hospital updates delivered directly to your inbox every week.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 relative z-10">
            <Input 
              placeholder="Enter your email" 
              className="bg-white/20 border-white/30 text-white placeholder:text-blue-200 py-6 rounded-xl"
            />
            <Button className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 rounded-xl font-bold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
