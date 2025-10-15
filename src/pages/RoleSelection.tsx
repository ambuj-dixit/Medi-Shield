import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Stethoscope, FlaskConical, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Role } from '@/types';
import { GlassCard } from '@/components/GlassCard';

const roles = [
  {
    role: 'admin' as Role,
    title: 'Administrator',
    icon: Shield,
    color: 'cyan' as const,
    permissions: ['Full system control', 'User management', 'Device inventory', 'Settings & configuration']
  },
  {
    role: 'nursing' as Role,
    title: 'Nursing / Reception',
    icon: Stethoscope,
    color: 'magenta' as const,
    permissions: ['Patient registration', 'Ward management', 'Assign wearables', 'Check-in/Check-out']
  },
  {
    role: 'lab' as Role,
    title: 'Laboratory',
    icon: FlaskConical,
    color: 'blue' as const,
    permissions: ['Upload lab results', 'Link MDR reports', 'View patient labs', 'Trigger alerts']
  },
  {
    role: 'response' as Role,
    title: 'Response Team',
    icon: Users,
    color: 'lime' as const,
    permissions: ['View alerts', 'Manage tasks', 'Contact tracing', 'Ward routing']
  }
];

export default function RoleSelection() {
  const navigate = useNavigate();
  const { selectRole } = useAuth();

  const handleRoleSelect = (role: Role) => {
    selectRole(role);
    navigate('/auth');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-cyan rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-heading font-bold mb-4 bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-magenta bg-clip-text text-transparent">
            MDR Infection Control System
          </h1>
          <p className="text-xl text-muted-foreground">Select your role to continue</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((roleData, index) => {
            const Icon = roleData.icon;
            return (
              <motion.div
                key={roleData.role}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <GlassCard 
                  hoverable 
                  glowColor={roleData.color}
                  onClick={() => handleRoleSelect(roleData.role)}
                  className="h-full"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 shadow-[0_0_20px_hsl(var(--neon-${roleData.color})/0.4)]`}>
                      <Icon className={`h-12 w-12 text-neon-${roleData.color}`} />
                    </div>
                    <h3 className="text-xl font-heading font-semibold">{roleData.title}</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground text-left w-full">
                      {roleData.permissions.map((perm, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-neon-cyan mr-2">•</span>
                          <span>{perm}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 rounded-lg bg-neon-${roleData.color}/10 border border-neon-${roleData.color}/30 text-neon-${roleData.color} font-semibold hover:bg-neon-${roleData.color}/20 transition-all`}
                    >
                      Continue as {roleData.title}
                    </motion.button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8 text-sm text-muted-foreground"
        >
          Your selection will determine your dashboard and permissions
        </motion.p>
      </div>
    </div>
  );
}
