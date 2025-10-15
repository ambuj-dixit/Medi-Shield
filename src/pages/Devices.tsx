import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { GlassCard } from '@/components/GlassCard';
import { useDevices } from '@/hooks/useData';
import { Badge } from '@/components/ui/badge';
import { Radio, Battery } from 'lucide-react';

export default function Devices() {
  const { data: devices = [] } = useDevices();

  return (
    <Layout activeRoute="/devices">
      <PageTransition>
        <div className="space-y-6">
          <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Device Inventory
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {devices.map(device => (
              <GlassCard key={device.id}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Radio className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-semibold">{device.tag}</p>
                      <p className="text-sm text-muted-foreground">
                        {device.assignedTo ? `Assigned to ${device.assignedTo}` : 'Not assigned'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={device.status === 'available' ? 'success' : 'default'}>
                      {device.status}
                    </Badge>
                    <div className="flex items-center gap-1 mt-2 text-sm">
                      <Battery className="h-4 w-4" />
                      {device.batteryLevel}%
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
