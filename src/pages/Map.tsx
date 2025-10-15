import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { usePatients } from '@/hooks/useData';
import { Badge } from '@/components/ui/badge';

export default function Map() {
  const { data: patients = [] } = usePatients();

  const wards = ['ICU', 'Cardiology', 'Oncology'];
  const getWardPatients = (ward: string) => patients.filter(p => p.ward === ward);

  return (
    <Layout activeRoute="/map">
      <PageTransition>
        <div className="space-y-6">
          <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Ward Map
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {wards.map(ward => {
              const wardPatients = getWardPatients(ward);
              const hasMDR = wardPatients.some(p => p.status === 'MDR Positive');
              
              return (
                <GlassCard key={ward} glowColor={hasMDR ? 'magenta' : 'blue'}>
                  <h3 className="text-xl font-semibold mb-4">{ward} Ward</h3>
                  <div className="space-y-2">
                    {wardPatients.map(p => (
                      <div key={p.id} className="p-3 rounded-lg bg-card border border-primary/20 dark:border-white/10">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold">{p.name}</p>
                            <p className="text-sm text-muted-foreground">Room {p.room}</p>
                          </div>
                          <Badge variant={p.status === 'MDR Positive' ? 'destructive' : 'success'}>
                            {p.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
