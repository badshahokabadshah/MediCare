import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  User, 
  CheckCircle2, 
  XCircle, 
  Clock3, 
  PlusCircle,
  FileText,
  Activity,
  ChevronRight,
  Stethoscope
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Appointment, User as UserType } from '@/types';

export default function Dashboard({ user }: { user: UserType | null }) {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    const token = localStorage.getItem('token');
    fetch('/api/appointments', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setAppointments(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load dashboard data');
        setLoading(false);
      });
  }, [user, navigate]);

  if (!user) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Confirmed</Badge>;
      case 'cancelled': return <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-none">Cancelled</Badge>;
      default: return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">Pending</Badge>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome, {user.name}</h1>
          <p className="text-slate-500">Manage your {user.role === 'doctor' ? 'patient bookings' : 'appointments'} and health records.</p>
        </div>
        {user.role === 'patient' && (
          <Button onClick={() => navigate('/booking')} className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-2">
            <PlusCircle size={20} />
            <span>New Appointment</span>
          </Button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Appointments', value: appointments.length, icon: Calendar, color: 'blue' },
          { label: 'Pending', value: appointments.filter(a => a.status === 'pending').length, icon: Clock3, color: 'amber' },
          { label: 'Confirmed', value: appointments.filter(a => a.status === 'confirmed').length, icon: CheckCircle2, color: 'green' },
          { label: 'Health Records', value: '0', icon: FileText, color: 'indigo' },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-lg shadow-slate-100">
            <CardContent className="p-6 flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Appointments Table */}
        <div className="lg:col-span-2">
          <Card className="border-none shadow-xl shadow-slate-100">
            <CardHeader>
              <CardTitle>Recent Appointments</CardTitle>
              <CardDescription>A list of your upcoming and past medical visits.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="py-12 text-center text-slate-500">Loading appointments...</div>
              ) : appointments.length === 0 ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <Calendar size={32} />
                  </div>
                  <p className="text-slate-500">No appointments found.</p>
                  {user.role === 'patient' && (
                    <Button variant="outline" onClick={() => navigate('/booking')}>Book your first visit</Button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{user.role === 'doctor' ? 'Patient' : 'Doctor'}</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appointments.map((apt) => (
                        <TableRow key={apt.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                                {user.role === 'doctor' ? <User size={16} /> : <Stethoscope size={16} />}
                              </div>
                              <span>{user.role === 'doctor' ? apt.patientName : apt.doctorName}</span>
                            </div>
                          </TableCell>
                          <TableCell>{apt.date}</TableCell>
                          <TableCell>{apt.time}</TableCell>
                          <TableCell>{getStatusBadge(apt.status)}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">Details</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <Card className="border-none shadow-xl shadow-slate-100 bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full -mr-16 -mt-16 blur-2xl" />
            <CardHeader>
              <CardTitle className="text-xl">Health Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-lg">{user.name}</div>
                  <div className="text-slate-400 text-sm uppercase tracking-wider">{user.role}</div>
                </div>
              </div>
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Email</span>
                  <span>{user.email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Member Since</span>
                  <span>April 2026</span>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 border-none">Edit Profile</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl shadow-slate-100">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {[
                { label: 'View Reports', icon: FileText },
                { label: 'Prescriptions', icon: Activity },
                { label: 'Billing History', icon: ChevronRight },
              ].map((action, i) => (
                <button 
                  key={i} 
                  className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none"
                >
                  <div className="flex items-center space-x-3 text-slate-700">
                    <action.icon size={18} className="text-blue-600" />
                    <span className="font-medium">{action.label}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
