import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { StatCard } from '@/components/StatCard';
import { GlassCard } from '@/components/GlassCard';
import { Users, UserPlus, Radio, AlertCircle } from 'lucide-react';
import { usePatients, useDevices, useAlerts } from '@/hooks/useData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function NursingDashboard() {
  const navigate = useNavigate();
  const { data: patients, isLoading: loadingPatients } = usePatients();
  const { data: devices, isLoading: loadingDevices } = useDevices();
  const { data: alerts, isLoading: loadingAlerts } = useAlerts();

  const myWardPatients = patients?.filter(p => p.ward === 'ICU' || p.ward === 'Cardiology') || [];
  const totalPatients = myWardPatients.length;
  const isolatedPatients = myWardPatients.filter(p => p.status === 'Isolated').length;
  const availableDevices = devices?.filter(d => d.status === 'available').length || 0;
  const recentAlerts = alerts?.filter(a => a.status === 'pending').length || 0;

  return (
    <Layout activeRoute="/nursing">
      <PageTransition>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold mb-2">Nursing Dashboard</h1>
              <p className="text-muted-foreground">Patient registration and ward management</p>
            </div>
            <Button variant="neon" size="lg" onClick={() => navigate('/patients/new')}>
              <UserPlus className="mr-2 h-5 w-5" />
              Add New Patient
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="My Ward Patients"
              value={loadingPatients ? '—' : totalPatients}
              icon={Users}
              iconColor="magenta"
              trend="Active under care"
            />
            <StatCard
              title="Isolated"
              value={loadingPatients ? '—' : isolatedPatients}
              icon={AlertCircle}
              iconColor="cyan"
              trend="Requires precautions"
            />
            <StatCard
              title="Available Bands"
              value={loadingDevices ? '—' : availableDevices}
              icon={Radio}
              iconColor="blue"
              trend="Ready to assign"
            />
            <StatCard
              title="Pending Alerts"
              value={loadingAlerts ? '—' : recentAlerts}
              icon={AlertCircle}
              iconColor="lime"
              trend="Requires attention"
            />
          </div>

          {/* Quick Actions */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="glass" className="h-24 flex flex-col items-center justify-center" onClick={() => navigate('/patients/new')}>
                <UserPlus className="h-6 w-6 mb-2" />
                <span>New Patient Check-in</span>
              </Button>
              <Button variant="glass" className="h-24 flex flex-col items-center justify-center">
                <AlertCircle className="h-6 w-6 mb-2" />
                <span>Mark Isolation</span>
              </Button>
              <Button variant="glass" className="h-24 flex flex-col items-center justify-center">
                <Radio className="h-6 w-6 mb-2" />
                <span>Assign Wearable</span>
              </Button>
            </div>
          </GlassCard>

          {/* Recent Patients */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Recent Patients</h2>
            {loadingPatients ? (
              <div className="shimmer h-64 rounded-lg" />
            ) : (
              <div className="space-y-3">
                {myWardPatients.slice(0, 5).map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                    onClick={() => navigate(`/patients/${patient.id}`)}>
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        patient.status === 'Active' ? 'bg-success shadow-[0_0_10px_hsl(var(--success))]' :
                        patient.status === 'Isolated' ? 'bg-warning shadow-[0_0_10px_hsl(var(--warning))]' :
                        'bg-destructive shadow-[0_0_10px_hsl(var(--destructive))]'
                      }`} />
                      <div>
                        <h3 className="font-semibold">{patient.name}</h3>
                        <p className="text-sm text-muted-foreground">MRN: {patient.mrn} • {patient.ward} {patient.room}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={
                        patient.status === 'Active' ? 'success' :
                        patient.status === 'Isolated' ? 'warning' :
                        'destructive'
                      }>
                        {patient.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{patient.lastMDR}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
