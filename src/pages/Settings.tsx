import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { useUsers } from '@/hooks/useData';
import { Badge } from '@/components/ui/badge';

export default function Settings() {
  const { data: users = [] } = useUsers();

  return (
    <Layout activeRoute="/settings">
      <PageTransition>
        <div className="space-y-6">
          <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            System Settings
          </h1>

          <GlassCard>
            <h3 className="text-lg font-semibold mb-4">User Management</h3>
            <div className="space-y-3">
              {users.map(user => (
                <div key={user.id} className="p-4 rounded-lg bg-card border border-primary/20 dark:border-white/10">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <Badge>{user.role}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </PageTransition>
    </Layout>
  );
}
