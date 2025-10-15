import { LucideIcon } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  iconColor?: 'cyan' | 'magenta' | 'blue' | 'lime';
  className?: string;
}

export const StatCard = ({ title, value, icon: Icon, trend, iconColor = 'cyan', className }: StatCardProps) => {
  const iconColorClasses = {
    cyan: 'text-neon-cyan',
    magenta: 'text-neon-magenta',
    blue: 'text-neon-blue',
    lime: 'text-neon-lime'
  };

  const iconGlowClasses = {
    cyan: 'shadow-[0_0_20px_hsl(var(--neon-cyan)/0.6)]',
    magenta: 'shadow-[0_0_20px_hsl(var(--neon-magenta)/0.6)]',
    blue: 'shadow-[0_0_20px_hsl(var(--neon-blue)/0.6)]',
    lime: 'shadow-[0_0_20px_hsl(var(--neon-lime)/0.6)]'
  };

  return (
    <GlassCard className={cn('animate-float', className)} glowColor={iconColor}>
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold font-heading text-glow">{value}</p>
          {trend && (
            <p className="text-xs text-muted-foreground">{trend}</p>
          )}
        </div>
        <div className={cn(
          'p-3 rounded-xl bg-white/5 border border-white/10',
          iconGlowClasses[iconColor]
        )}>
          <Icon className={cn('h-6 w-6', iconColorClasses[iconColor])} />
        </div>
      </div>
    </GlassCard>
  );
};
