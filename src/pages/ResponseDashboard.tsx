import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { StatCard } from '@/components/StatCard';
import { GlassCard } from '@/components/GlassCard';
import { Bell, CheckSquare, MapPin, Users } from 'lucide-react';
import { useAlerts } from '@/hooks/useData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function ResponseDashboard() {
  const navigate = useNavigate();
  const { data: alerts, isLoading } = useAlerts();

  const pendingAlerts = alerts?.filter(a => a.status === 'pending').length || 0;
  const criticalAlerts = alerts?.filter(a => a.severity === 'Critical').length || 0;
  const acknowledgedAlerts = alerts?.filter(a => a.status === 'acknowledged').length || 0;
  const affectedPatients = new Set(alerts?.flatMap(a => a.patients)).size;

  return (
    <Layout activeRoute="/response">
      <PageTransition>
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-heading font-bold mb-2">Response Team Dashboard</h1>
            <p className="text-muted-foreground">Alert management and containment tasks</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Pending Alerts"
              value={isLoading ? '—' : pendingAlerts}
              icon={Bell}
              iconColor="lime"
              trend="Requires action"
            />
            <StatCard
              title="Critical"
              value={isLoading ? '—' : criticalAlerts}
              icon={Bell}
              iconColor="magenta"
              trend="High priority"
            />
            <StatCard
              title="In Progress"
              value={isLoading ? '—' : acknowledgedAlerts}
              icon={CheckSquare}
              iconColor="cyan"
              trend="Being handled"
            />
            <StatCard
              title="Affected Patients"
              value={isLoading ? '—' : affectedPatients}
              icon={Users}
              iconColor="blue"
              trend="Under monitoring"
            />
          </div>

          {/* Quick Actions */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="glass" className="h-24 flex flex-col items-center justify-center" onClick={() => navigate('/alerts')}>
                <Bell className="h-6 w-6 mb-2 text-neon-lime" />
                <span>View All Alerts</span>
              </Button>
              <Button variant="glass" className="h-24 flex flex-col items-center justify-center" onClick={() => navigate('/map')}>
                <MapPin className="h-6 w-6 mb-2 text-neon-cyan" />
                <span>Ward Map</span>
              </Button>
              <Button variant="glass" className="h-24 flex flex-col items-center justify-center">
                <CheckSquare className="h-6 w-6 mb-2 text-neon-blue" />
                <span>Task Queue</span>
              </Button>
            </div>
          </GlassCard>

          {/* Priority Alert Queue */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Priority Alert Queue</h2>
            {isLoading ? (
              <div className="shimmer h-64 rounded-lg" />
            ) : (
              <div className="space-y-3">
                {alerts?.sort((a, b) => {
                  const severityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
                  return severityOrder[a.severity] - severityOrder[b.severity];
                }).slice(0, 5).map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                    onClick={() => navigate(`/alerts/${alert.id}`)}>
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-3 h-3 rounded-full animate-pulse ${
                        alert.severity === 'Critical' ? 'bg-destructive shadow-[0_0_15px_hsl(var(--destructive))]' :
                        alert.severity === 'High' ? 'bg-warning shadow-[0_0_15px_hsl(var(--warning))]' :
                        'bg-neon-cyan shadow-[0_0_15px_hsl(var(--neon-cyan))]'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{alert.type}</h3>
                          <Badge variant={
                            alert.severity === 'Critical' ? 'destructive' :
                            alert.severity === 'High' ? 'warning' : 'glass'
                          }>
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{alert.organism} • Ward {alert.ward}</p>
                        <p className="text-xs text-neon-cyan mt-1">{alert.patients.length} patients affected</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={alert.status === 'pending' ? 'warning' : 'success'}>
                        {alert.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(alert.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

          {/* Contact Tracing Preview */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Contact Tracing Network</h2>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              <p>Interactive contact graph visualization coming soon</p>
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
