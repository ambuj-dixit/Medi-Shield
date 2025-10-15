import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { usePatients } from '@/hooks/useData';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function Patients() {
  const { data: patients = [], isLoading } = usePatients();
  const { selectedRole } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.mrn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.ward.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canEdit = selectedRole === 'admin' || selectedRole === 'nursing';

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'destructive' | 'success' | 'warning'> = {
      'Active': 'success',
      'Isolated': 'warning',
      'MDR Positive': 'destructive'
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  return (
    <Layout activeRoute="/patients">
      <PageTransition>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Patient Registry
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage and track all patients in the system
              </p>
            </div>
            {canEdit && (
              <Button 
                variant="neon" 
                onClick={() => navigate('/patients/new')}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Patient
              </Button>
            )}
          </div>

          <GlassCard>
            <div className="flex items-center space-x-2 mb-6">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, MRN, or ward..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent border-primary/20 dark:border-white/10"
              />
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-muted/50 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    className="p-4 rounded-lg bg-card border border-primary/20 dark:border-white/10 hover:bg-primary/5 transition-all cursor-pointer"
                    onClick={() => navigate(`/patients/${patient.id}`)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-lg">{patient.name}</h3>
                          {getStatusBadge(patient.status)}
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                          <div>
                            <span className="font-medium">MRN:</span> {patient.mrn}
                          </div>
                          <div>
                            <span className="font-medium">Ward:</span> {patient.ward}
                          </div>
                          <div>
                            <span className="font-medium">Room:</span> {patient.room}
                          </div>
                          <div>
                            <span className="font-medium">Device:</span> {patient.deviceId || 'None'}
                          </div>
                        </div>
                        {patient.lastMDR && patient.lastMDR !== 'None' && (
                          <div className="mt-2 text-sm text-destructive">
                            <span className="font-medium">Last MDR:</span> {patient.lastMDR}
                          </div>
                        )}
                      </div>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                ))}

                {filteredPatients.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No patients found</p>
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
