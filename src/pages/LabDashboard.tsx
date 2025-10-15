import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { StatCard } from '@/components/StatCard';
import { GlassCard } from '@/components/GlassCard';
import { FlaskConical, Upload, CheckCircle, AlertTriangle } from 'lucide-react';
import { useLabResults } from '@/hooks/useData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

export default function LabDashboard() {
  const navigate = useNavigate();
  const { data: labResults, isLoading } = useLabResults();

  const totalResults = labResults?.length || 0;
  const mdrPositive = labResults?.filter(l => l.resistance.includes('R to')).length || 0;
  const uploadedToday = labResults?.filter(l => l.date === new Date().toISOString().split('T')[0]).length || 0;

  return (
    <Layout activeRoute="/lab">
      <PageTransition>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold mb-2">Laboratory Dashboard</h1>
              <p className="text-muted-foreground">Upload and manage lab results</p>
            </div>
            <Button variant="neon" size="lg" onClick={() => navigate('/labs/upload')}>
              <Upload className="mr-2 h-5 w-5" />
              Upload Lab Result
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Results"
              value={isLoading ? '—' : totalResults}
              icon={FlaskConical}
              iconColor="blue"
              trend="All time"
            />
            <StatCard
              title="MDR Positive"
              value={isLoading ? '—' : mdrPositive}
              icon={AlertTriangle}
              iconColor="magenta"
              trend="Requires isolation"
            />
            <StatCard
              title="Uploaded Today"
              value={isLoading ? '—' : uploadedToday}
              icon={Upload}
              iconColor="cyan"
              trend="Recent activity"
            />
            <StatCard
              title="Pending Review"
              value="0"
              icon={CheckCircle}
              iconColor="lime"
              trend="All reviewed"
            />
          </div>

          {/* Upload Quick Action */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Quick Upload</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="glass" className="h-32 flex flex-col items-center justify-center" onClick={() => navigate('/labs/upload')}>
                <Upload className="h-8 w-8 mb-2 text-neon-blue" />
                <span className="font-semibold">Manual Entry</span>
                <span className="text-xs text-muted-foreground mt-1">Enter lab result manually</span>
              </Button>
              <Button variant="glass" className="h-32 flex flex-col items-center justify-center">
                <FlaskConical className="h-8 w-8 mb-2 text-neon-cyan" />
                <span className="font-semibold">CSV Import</span>
                <span className="text-xs text-muted-foreground mt-1">Bulk upload via CSV</span>
              </Button>
            </div>
          </GlassCard>

          {/* Recent Lab Results */}
          <GlassCard>
            <h2 className="text-2xl font-heading font-semibold mb-4">Recent Lab Results</h2>
            {isLoading ? (
              <div className="shimmer h-64 rounded-lg" />
            ) : (
              <div className="space-y-3">
                {labResults?.map((result) => (
                  <div key={result.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{result.patient}</h3>
                        <Badge variant="glass" className="text-xs">{result.mrn}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{result.organism}</p>
                      <p className="text-xs text-muted-foreground">{result.resistance}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={result.resistance.includes('R to') ? 'destructive' : 'success'}>
                        {result.resistance.includes('R to') ? 'MDR' : 'Susceptible'}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(result.date).toLocaleDateString()}</p>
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
