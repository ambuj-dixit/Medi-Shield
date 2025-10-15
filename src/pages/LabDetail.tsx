import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLabResults, usePatients } from '@/hooks/useData';
import { ArrowLeft, FlaskConical, User, Calendar, FileText } from 'lucide-react';

export default function LabDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: labResults = [] } = useLabResults();
  const { data: patients = [] } = usePatients();

  const lab = labResults.find(l => l.id === id);
  const patient = patients.find(p => p.mrn === lab?.mrn);

  if (!lab) {
    return (
      <Layout>
        <PageTransition>
          <div className="text-center py-12">
            <p className="text-muted-foreground">Lab result not found</p>
            <Button onClick={() => navigate('/labs')} className="mt-4">
              Back to Labs
            </Button>
          </div>
        </PageTransition>
      </Layout>
    );
  }

  const isResistant = !lab.resistance.toLowerCase().includes('susceptible');

  return (
    <Layout activeRoute="/labs">
      <PageTransition>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => navigate('/labs')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Lab Results
          </Button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold">{lab.organism}</h1>
              <p className="text-muted-foreground mt-2">Lab ID: {lab.id}</p>
            </div>
            <Badge variant={isResistant ? 'destructive' : 'success'}>
              {isResistant ? 'Resistant' : 'Susceptible'}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard glowColor="blue">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <FlaskConical className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-semibold">Lab Information</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Organism</p>
                    <p className="font-semibold text-lg">{lab.organism}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Resistance Profile</p>
                    <p className="font-semibold">{lab.resistance}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Test Date</p>
                    <p className="font-semibold">{new Date(lab.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Uploaded By</p>
                    <p className="font-semibold">{lab.uploadedBy}</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard glowColor="cyan">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <User className="h-6 w-6 text-secondary" />
                  <h3 className="text-lg font-semibold">Patient Information</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Patient Name</p>
                    <p className="font-semibold text-lg">{lab.patient}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">MRN</p>
                    <p className="font-semibold">{lab.mrn}</p>
                  </div>
                  {patient && (
                    <>
                      <div>
                        <p className="text-sm text-muted-foreground">Ward</p>
                        <p className="font-semibold">{patient.ward}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Room</p>
                        <p className="font-semibold">{patient.room}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/patients/${patient.id}`)}
                        className="w-full mt-2"
                      >
                        View Patient Details
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="h-6 w-6 text-accent" />
              <h3 className="text-lg font-semibold">Clinical Recommendations</h3>
            </div>
            <div className="space-y-3">
              {isResistant ? (
                <>
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30">
                    <p className="font-semibold text-destructive">Action Required</p>
                    <p className="text-sm mt-1">
                      MDR organism detected. Implement contact precautions and isolation protocols.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-warning/10 border border-warning/30">
                    <p className="font-semibold text-warning">Contact Tracing</p>
                    <p className="text-sm mt-1">
                      Initiate contact tracing for all staff and patients who had contact in the last 48 hours.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <p className="font-semibold text-primary">Notification</p>
                    <p className="text-sm mt-1">
                      Alert response team and update patient isolation status immediately.
                    </p>
                  </div>
                </>
              ) : (
                <div className="p-3 rounded-lg bg-success/10 border border-success/30">
                  <p className="font-semibold text-success">Standard Precautions</p>
                  <p className="text-sm mt-1">
                    Organism is susceptible to treatment. Continue standard infection control protocols.
                  </p>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
