import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  glowColor?: 'cyan' | 'magenta' | 'blue' | 'lime';
  onClick?: () => void;
}

export const GlassCard = ({ 
  children, 
  className, 
  hoverable = false, 
  glowColor = 'cyan',
  onClick 
}: GlassCardProps) => {
  const glowClasses = {
    cyan: 'hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.4)]',
    magenta: 'hover:shadow-[0_0_30px_hsl(var(--neon-magenta)/0.4)]',
    blue: 'hover:shadow-[0_0_30px_hsl(var(--neon-blue)/0.4)]',
    lime: 'hover:shadow-[0_0_30px_hsl(var(--neon-lime)/0.4)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hoverable ? { y: -4, scale: 1.02 } : undefined}
      onClick={onClick}
      className={cn(
        'glass-card p-6',
        hoverable && `cursor-pointer transition-all duration-300 ${glowClasses[glowColor]}`,
        className
      )}
    >
      {children}
    </motion.div>
  );
};
