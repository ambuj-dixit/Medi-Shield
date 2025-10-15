import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { 
  LogOut, 
  LayoutDashboard, 
  Users, 
  FlaskConical, 
  Bell, 
  Map, 
  Settings, 
  Radio 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
  activeRoute?: string;
}

export const Layout = ({ children, activeRoute }: LayoutProps) => {
  const navigate = useNavigate();
  const { user, logout, selectedRole } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Role-specific navigation items
  const getNavItems = () => {
    const common = [
      { icon: LayoutDashboard, label: 'Dashboard', path: `/${selectedRole}` }
    ];

    switch (selectedRole) {
      case 'admin':
        return [
          ...common,
          { icon: Users, label: 'Patients', path: '/patients' },
          { icon: Radio, label: 'Devices', path: '/devices' },
          { icon: FlaskConical, label: 'Labs', path: '/labs' },
          { icon: Bell, label: 'Alerts', path: '/alerts' },
          { icon: Map, label: 'Ward Map', path: '/map' },
          { icon: Settings, label: 'Settings', path: '/settings' }
        ];
      case 'nursing':
        return [
          ...common,
          { icon: Users, label: 'Patients', path: '/patients' },
          { icon: Bell, label: 'Alerts', path: '/alerts' },
          { icon: Map, label: 'Ward Map', path: '/map' }
        ];
      case 'lab':
        return [
          ...common,
          { icon: FlaskConical, label: 'Lab Results', path: '/labs' },
          { icon: Users, label: 'Patients', path: '/patients' }
        ];
      case 'response':
        return [
          ...common,
          { icon: Bell, label: 'Alerts', path: '/alerts' },
          { icon: Map, label: 'Ward Map', path: '/map' },
          { icon: Users, label: 'Patients', path: '/patients' }
        ];
      default:
        return common;
    }
  };

  const navItems = getNavItems();

  const roleColors = {
    admin: 'text-neon-cyan',
    nursing: 'text-neon-magenta',
    lab: 'text-neon-blue',
    response: 'text-neon-lime'
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 glass-panel border-r border-primary/20 dark:border-white/10 flex flex-col">
        <div className="p-6 border-b border-primary/20 dark:border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MDR Control
            </h2>
            <p className={cn('text-sm mt-1 font-semibold', roleColors[selectedRole!])}>
              {selectedRole?.toUpperCase()}
            </p>
          </div>
          <ThemeToggle />
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  'w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all',
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_hsl(var(--primary)/0.3)]'
                    : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-primary/20 dark:border-white/10">
          <div className="mb-4 p-3 rounded-lg bg-primary/10 dark:bg-white/5">
            <p className="text-xs text-muted-foreground">Logged in as</p>
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          <Button
            variant="glass"
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
