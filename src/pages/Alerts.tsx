import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAlerts, useUpdateAlert } from '@/hooks/useData';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Bell, AlertCircle, Eye, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function Alerts() {
  const { data: alerts = [], isLoading } = useAlerts();
  const { selectedRole } = useAuth();
  const navigate = useNavigate();
  const updateAlert = useUpdateAlert();
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'acknowledged'>('all');

  const canAcknowledge = selectedRole === 'admin' || selectedRole === 'response';

  const filteredAlerts = alerts.filter(alert => 
    filterStatus === 'all' || alert.status === filterStatus
  );

  const handleAcknowledge = (alertId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const alert = alerts.find(a => a.id === alertId);
    if (alert && canAcknowledge) {
      updateAlert.mutate(
        { ...alert, status: 'acknowledged' },
        {
          onSuccess: () => {
            toast.success('Alert acknowledged');
          }
        }
      );
    }
  };

  const getSeverityColor = (severity: string) => {
    const colors: Record<string, 'destructive' | 'warning' | 'default'> = {
      'Critical': 'destructive',
      'High': 'destructive',
      'Medium': 'warning',
      'Low': 'default'
    };
    return colors[severity] || 'default';
  };

  const sortedAlerts = [...filteredAlerts].sort((a, b) => {
    const severityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
    const statusOrder = { 'pending': 0, 'acknowledged': 1 };
    
    if (a.status !== b.status) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return severityOrder[a.severity] - severityOrder[b.severity];
  });

  return (
    <Layout activeRoute="/alerts">
      <PageTransition>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-destructive to-warning bg-clip-text text-transparent">
                Alert Management
              </h1>
              <p className="text-muted-foreground mt-2">
                Monitor and respond to MDR infection alerts
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('all')}
              >
                All ({alerts.length})
              </Button>
              <Button
                variant={filterStatus === 'pending' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('pending')}
              >
                Pending ({alerts.filter(a => a.status === 'pending').length})
              </Button>
              <Button
                variant={filterStatus === 'acknowledged' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus('acknowledged')}
              >
                Acknowledged ({alerts.filter(a => a.status === 'acknowledged').length})
              </Button>
            </div>
          </div>

          <GlassCard>
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-28 bg-muted/50 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {sortedAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-5 rounded-lg border-2 transition-all cursor-pointer ${
                      alert.status === 'pending'
                        ? 'bg-destructive/5 border-destructive/30 hover:bg-destructive/10'
                        : 'bg-card border-primary/20 dark:border-white/10 hover:bg-primary/5'
                    }`}
                    onClick={() => navigate(`/alerts/${alert.id}`)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          {alert.status === 'pending' ? (
                            <AlertCircle className="h-6 w-6 text-destructive animate-pulse" />
                          ) : (
                            <CheckCircle className="h-6 w-6 text-success" />
                          )}
                          <h3 className="font-semibold text-xl">{alert.type}</h3>
                          <Badge variant={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                          <Badge variant={alert.status === 'pending' ? 'default' : 'success'}>
                            {alert.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-3">
                          <div>
                            <span className="font-medium">Organism:</span> {alert.organism}
                          </div>
                          <div>
                            <span className="font-medium">Ward:</span> {alert.ward}
                          </div>
                          <div>
                            <span className="font-medium">Patients:</span> {alert.patients.length}
                          </div>
                          <div>
                            <span className="font-medium">Created:</span>{' '}
                            {new Date(alert.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                        {alert.status === 'pending' && (
                          <p className="text-sm text-destructive font-medium">
                            ⚠️ Requires immediate attention from response team
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        {alert.status === 'pending' && canAcknowledge && (
                          <Button
                            variant="neon"
                            size="sm"
                            onClick={(e) => handleAcknowledge(alert.id, e)}
                          >
                            <Bell className="mr-2 h-4 w-4" />
                            Acknowledge
                          </Button>
                        )}
                        <Button variant="ghost" size="icon">
                          <Eye className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                {sortedAlerts.length === 0 && (
                  <div className="text-center py-12">
                    <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No alerts found</p>
                  </div>
                )}
              </div>
            )}
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
