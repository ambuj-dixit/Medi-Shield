import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useLabResults, useAddLabResult } from '@/hooks/useData';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, FlaskConical, Upload, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

export default function Labs() {
  const { data: labResults = [], isLoading } = useLabResults();
  const { selectedRole } = useAuth();
  const navigate = useNavigate();
  const createLabResult = useAddLabResult();
  
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({
    mrn: '',
    patient: '',
    organism: '',
    resistance: '',
  });

  const canUpload = selectedRole === 'admin' || selectedRole === 'lab';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newLabResult = {
      id: `L${Date.now()}`,
      ...formData,
      date: new Date().toISOString().split('T')[0],
      uploadedBy: `${selectedRole}@hospital.local`
    };

    createLabResult.mutate(newLabResult, {
      onSuccess: () => {
        toast.success('Lab result uploaded successfully!');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setFormData({ mrn: '', patient: '', organism: '', resistance: '' });
        setShowUploadForm(false);
      }
    });
  };

  const getResistanceBadge = (resistance: string) => {
    if (resistance.toLowerCase().includes('susceptible')) {
      return <Badge variant="success">Susceptible</Badge>;
    }
    return <Badge variant="destructive">Resistant</Badge>;
  };

  return (
    <Layout activeRoute="/labs">
      <PageTransition>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Laboratory Results
              </h1>
              <p className="text-muted-foreground mt-2">
                Upload and manage MDR lab test results
              </p>
            </div>
            {canUpload && (
              <Button 
                variant="neon" 
                onClick={() => setShowUploadForm(!showUploadForm)}
              >
                {showUploadForm ? 'Cancel' : <><Upload className="mr-2 h-4 w-4" />Upload Result</>}
              </Button>
            )}
          </div>

          {showUploadForm && canUpload && (
            <GlassCard glowColor="blue">
              <h3 className="text-lg font-semibold mb-4">Upload New Lab Result</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mrn">MRN</Label>
                    <Input
                      id="mrn"
                      placeholder="MRN0001"
                      value={formData.mrn}
                      onChange={(e) => setFormData({ ...formData, mrn: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patient">Patient Name</Label>
                    <Input
                      id="patient"
                      placeholder="John Doe"
                      value={formData.patient}
                      onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="organism">Organism</Label>
                    <Input
                      id="organism"
                      placeholder="E.g., MRSA, Klebsiella"
                      value={formData.organism}
                      onChange={(e) => setFormData({ ...formData, organism: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resistance">Resistance Profile</Label>
                    <Input
                      id="resistance"
                      placeholder="E.g., R to Methicillin"
                      value={formData.resistance}
                      onChange={(e) => setFormData({ ...formData, resistance: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                </div>
                <Button type="submit" variant="neon" className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Submit Lab Result
                </Button>
              </form>
            </GlassCard>
          )}

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">All Lab Results</h3>
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-24 bg-muted/50 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {labResults.map((lab) => (
                  <div
                    key={lab.id}
                    className="p-4 rounded-lg bg-card border border-primary/20 dark:border-white/10 hover:bg-primary/5 transition-all cursor-pointer"
                    onClick={() => navigate(`/labs/${lab.id}`)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <FlaskConical className="h-5 w-5 text-primary" />
                          <h4 className="font-semibold text-lg">{lab.organism}</h4>
                          {getResistanceBadge(lab.resistance)}
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                          <div>
                            <span className="font-medium">Patient:</span> {lab.patient}
                          </div>
                          <div>
                            <span className="font-medium">MRN:</span> {lab.mrn}
                          </div>
                          <div>
                            <span className="font-medium">Date:</span> {new Date(lab.date).toLocaleDateString()}
                          </div>
                          <div>
                            <span className="font-medium">By:</span> {lab.uploadedBy.split('@')[0]}
                          </div>
                        </div>
                        <div className="mt-2 text-sm">
                          <span className="font-medium">Resistance:</span> {lab.resistance}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                ))}

                {labResults.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No lab results found</p>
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
