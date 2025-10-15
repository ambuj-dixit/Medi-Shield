import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAlerts, usePatients, useUpdateAlert } from '@/hooks/useData';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, AlertCircle, Users, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function AlertDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedRole } = useAuth();
  const { data: alerts = [] } = useAlerts();
  const { data: patients = [] } = usePatients();
  const updateAlert = useUpdateAlert();

  const alert = alerts.find(a => a.id === id);
  const affectedPatients = patients.filter(p => alert?.patients.includes(p.id));

  const canAcknowledge = selectedRole === 'admin' || selectedRole === 'response';

  if (!alert) {
    return (
      <Layout>
        <PageTransition>
          <div className="text-center py-12">
            <p className="text-muted-foreground">Alert not found</p>
            <Button onClick={() => navigate('/alerts')} className="mt-4">
              Back to Alerts
            </Button>
          </div>
        </PageTransition>
      </Layout>
    );
  }

  const handleAcknowledge = () => {
    if (canAcknowledge) {
      updateAlert.mutate(
        { ...alert, status: 'acknowledged' },
        {
          onSuccess: () => {
            toast.success('Alert acknowledged successfully');
          }
        }
      );
    }
  };

  const getSeverityColor = (severity: string): 'destructive' | 'warning' | 'default' => {
    const colors: Record<string, 'destructive' | 'warning' | 'default'> = {
      'Critical': 'destructive',
      'High': 'destructive',
      'Medium': 'warning',
      'Low': 'default'
    };
    return colors[severity] || 'default';
  };

  return (
    <Layout activeRoute="/alerts">
      <PageTransition>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => navigate('/alerts')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Alerts
          </Button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold">{alert.type}</h1>
              <p className="text-muted-foreground mt-2">Alert ID: {alert.id}</p>
            </div>
            <div className="flex gap-2">
              <Badge variant={getSeverityColor(alert.severity)}>
                {alert.severity}
              </Badge>
              <Badge variant={alert.status === 'pending' ? 'default' : 'success'}>
                {alert.status}
              </Badge>
            </div>
          </div>

          {alert.status === 'pending' && canAcknowledge && (
            <GlassCard glowColor="magenta">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Action Required</h3>
                  <p className="text-sm text-muted-foreground">
                    This alert requires acknowledgment from the response team
                  </p>
                </div>
                <Button variant="neon" onClick={handleAcknowledge}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Acknowledge Alert
                </Button>
              </div>
            </GlassCard>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard glowColor="blue">
              <div className="flex items-center space-x-3 mb-3">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <h3 className="font-semibold">Organism</h3>
              </div>
              <p className="text-2xl font-bold">{alert.organism}</p>
            </GlassCard>

            <GlassCard glowColor="cyan">
              <div className="flex items-center space-x-3 mb-3">
                <MapPin className="h-5 w-5 text-secondary" />
                <h3 className="font-semibold">Ward</h3>
              </div>
              <p className="text-2xl font-bold">{alert.ward}</p>
            </GlassCard>

            <GlassCard glowColor="lime">
              <div className="flex items-center space-x-3 mb-3">
                <Calendar className="h-5 w-5 text-success" />
                <h3 className="font-semibold">Created</h3>
              </div>
              <p className="text-lg font-bold">
                {new Date(alert.createdAt).toLocaleString()}
              </p>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="flex items-center space-x-3 mb-4">
              <Users className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-semibold">Affected Patients ({affectedPatients.length})</h3>
            </div>
            <div className="space-y-3">
              {affectedPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="p-4 rounded-lg bg-card border border-primary/20 dark:border-white/10 hover:bg-primary/5 transition-all cursor-pointer"
                  onClick={() => navigate(`/patients/${patient.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{patient.name}</h4>
                      <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                        <span>MRN: {patient.mrn}</span>
                        <span>Ward: {patient.ward}</span>
                        <span>Room: {patient.room}</span>
                      </div>
                    </div>
                    <Badge variant={patient.status === 'MDR Positive' ? 'destructive' : 'warning'}>
                      {patient.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">Recommended Actions</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30">
                <p className="font-semibold text-destructive">Immediate Isolation</p>
                <p className="text-sm mt-1">
                  Implement contact precautions for all affected patients
                </p>
              </div>
              <div className="p-3 rounded-lg bg-warning/10 border border-warning/30">
                <p className="font-semibold text-warning">Contact Tracing</p>
                <p className="text-sm mt-1">
                  Identify all staff and patients with recent contact history
                </p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                <p className="font-semibold text-primary">Enhanced Monitoring</p>
                <p className="text-sm mt-1">
                  Increase surveillance frequency in affected ward
                </p>
              </div>
              <div className="p-3 rounded-lg bg-success/10 border border-success/30">
                <p className="font-semibold text-success">Documentation</p>
                <p className="text-sm mt-1">
                  Update patient records and notify relevant departments
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
