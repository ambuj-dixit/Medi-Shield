import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { StatCard } from '@/components/StatCard';
import { GlassCard } from '@/components/GlassCard';
import { Users, AlertTriangle, Radio, FlaskConical } from 'lucide-react';
import { usePatients, useAlerts, useDevices, useLabResults } from '@/hooks/useData';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const { data: patients, isLoading: loadingPatients } = usePatients();
  const { data: alerts, isLoading: loadingAlerts } = useAlerts();
  const { data: devices, isLoading: loadingDevices } = useDevices();
  const { data: labResults, isLoading: loadingLabs } = useLabResults();

  const totalPatients = patients?.length || 0;
  const activeAlerts = alerts?.filter(a => a.status === 'pending').length || 0;
  const devicesOnline = devices?.filter(d => d.status === 'assigned').length || 0;
  const labsPending = labResults?.filter(l => l.organism !== 'Susceptible').length || 0;

  return (
    <Layout activeRoute="/admin">
      <PageTransition>
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-heading font-bold mb-2">Administrator Dashboard</h1>
            <p className="text-muted-foreground">Complete system oversight and control</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Patients"
              value={loadingPatients ? '—' : totalPatients}
              icon={Users}
              iconColor="cyan"
              trend="+3 today"
            />
            <StatCard
              title="Active Alerts"
              value={loadingAlerts ? '—' : activeAlerts}
              icon={AlertTriangle}
              iconColor="magenta"
              trend="2 critical"
            />
            <StatCard
              title="Devices Online"
              value={loadingDevices ? '—' : devicesOnline}
              icon={Radio}
              iconColor="blue"
              trend={`${devicesOnline}/${devices?.length || 0} active`}
            />
            <StatCard
              title="Labs Pending"
              value={loadingLabs ? '—' : labsPending}
              icon={FlaskConical}
              iconColor="lime"
              trend="MDR results"
            />
          </div>

          {/* Recent Alerts */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Recent Alerts</h2>
            {loadingAlerts ? (
              <div className="shimmer h-32 rounded-lg" />
            ) : (
              <div className="space-y-3">
                {alerts?.slice(0, 5).map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{alert.type}</h3>
                        <Badge variant={alert.severity === 'Critical' ? 'destructive' : alert.severity === 'High' ? 'warning' : 'glass'}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.organism} • Ward {alert.ward}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {new Date(alert.createdAt).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-neon-cyan">{alert.patients.length} patients</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

          {/* System Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <h2 className="text-2xl font-heading font-semibold mb-4">Device Status</h2>
              {loadingDevices ? (
                <div className="shimmer h-48 rounded-lg" />
              ) : (
                <div className="space-y-3">
                  {devices?.slice(0, 5).map((device) => (
                    <div key={device.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div>
                        <p className="font-semibold">{device.tag}</p>
                        <p className="text-sm text-muted-foreground">
                          {device.assignedTo ? `Assigned to ${device.assignedTo}` : 'Available'}
                        </p>
                      </div>
                      <Badge variant={
                        device.status === 'assigned' ? 'success' :
                        device.status === 'charging' ? 'warning' :
                        device.status === 'lost' ? 'destructive' : 'glass'
                      }>
                        {device.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>

            <GlassCard>
              <h2 className="text-2xl font-heading font-semibold mb-4">MDR Detection Trends</h2>
              <div className="h-48 flex items-center justify-center text-muted-foreground">
                <p>Chart visualization coming soon</p>
              </div>
            </GlassCard>
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
