import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { StatCard } from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePatients, useLabResults, useAlerts } from '@/hooks/useData';
import { ArrowLeft, User, Calendar, MapPin, Activity, FlaskConical, Bell } from 'lucide-react';

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: patients = [] } = usePatients();
  const { data: labResults = [] } = useLabResults();
  const { data: alerts = [] } = useAlerts();

  const patient = patients.find(p => p.id === id);
  const patientLabs = labResults.filter(lab => lab.mrn === patient?.mrn);
  const patientAlerts = alerts.filter(alert => alert.patients.includes(id || ''));

  if (!patient) {
    return (
      <Layout>
        <PageTransition>
          <div className="text-center py-12">
            <p className="text-muted-foreground">Patient not found</p>
            <Button onClick={() => navigate('/patients')} className="mt-4">
              Back to Patients
            </Button>
          </div>
        </PageTransition>
      </Layout>
    );
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Active': 'success',
      'Isolated': 'warning',
      'MDR Positive': 'destructive'
    };
    return colors[status] || 'default';
  };

  return (
    <Layout activeRoute="/patients">
      <PageTransition>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => navigate('/patients')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Patients
          </Button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold">{patient.name}</h1>
              <p className="text-muted-foreground mt-2">MRN: {patient.mrn}</p>
            </div>
            <Badge variant={getStatusColor(patient.status) as any}>
              {patient.status}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard
              title="Ward"
              value={patient.ward}
              icon={MapPin}
              iconColor="cyan"
            />
            <StatCard
              title="Room"
              value={patient.room}
              icon={User}
              iconColor="blue"
            />
            <StatCard
              title="Device ID"
              value={patient.deviceId || 'Not Assigned'}
              icon={Activity}
              iconColor="magenta"
            />
            <StatCard
              title="Admission Date"
              value={new Date(patient.admissionDate).toLocaleDateString()}
              icon={Calendar}
              iconColor="lime"
            />
          </div>

          <GlassCard>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="labs">
                  Lab Results ({patientLabs.length})
                </TabsTrigger>
                <TabsTrigger value="alerts">
                  Alerts ({patientAlerts.length})
                </TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-semibold">{patient.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date of Birth</p>
                    <p className="font-semibold">{new Date(patient.dob).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">MRN</p>
                    <p className="font-semibold">{patient.mrn}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Current Status</p>
                    <p className="font-semibold">{patient.status}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground">Last MDR Detection</p>
                    <p className="font-semibold">{patient.lastMDR || 'None'}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="labs" className="space-y-3">
                {patientLabs.map((lab) => (
                  <div
                    key={lab.id}
                    className="p-4 rounded-lg bg-card border border-primary/20 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <FlaskConical className="h-5 w-5 text-primary" />
                        <span className="font-semibold">{lab.organism}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(lab.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Resistance: {lab.resistance}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Uploaded by: {lab.uploadedBy}
                    </p>
                  </div>
                ))}
                {patientLabs.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No lab results found
                  </p>
                )}
              </TabsContent>

              <TabsContent value="alerts" className="space-y-3">
                {patientAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-4 rounded-lg bg-card border border-primary/20 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Bell className="h-5 w-5 text-destructive" />
                        <span className="font-semibold">{alert.type}</span>
                      </div>
                      <Badge variant={alert.severity === 'Critical' ? 'destructive' : 'warning'}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Organism: {alert.organism}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Ward: {alert.ward}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(alert.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
                {patientAlerts.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No alerts for this patient
                  </p>
                )}
              </TabsContent>

              <TabsContent value="timeline" className="space-y-3">
                <div className="relative border-l-2 border-primary/30 pl-6 space-y-6">
                  <div className="relative">
                    <div className="absolute -left-[29px] w-4 h-4 rounded-full bg-primary" />
                    <p className="text-sm font-semibold">Admitted to {patient.ward}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(patient.admissionDate).toLocaleDateString()}
                    </p>
                  </div>
                  {patientLabs.map((lab) => (
                    <div key={lab.id} className="relative">
                      <div className="absolute -left-[29px] w-4 h-4 rounded-full bg-secondary" />
                      <p className="text-sm font-semibold">Lab Result: {lab.organism}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(lab.date).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                  {patient.deviceId && (
                    <div className="relative">
                      <div className="absolute -left-[29px] w-4 h-4 rounded-full bg-accent" />
                      <p className="text-sm font-semibold">Wearable Assigned</p>
                      <p className="text-xs text-muted-foreground">Device: {patient.deviceId}</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
