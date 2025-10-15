import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/GlassCard";
import { Home, AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <GlassCard className="max-w-md w-full text-center">
        <AlertCircle className="h-16 w-16 text-neon-magenta mx-auto mb-4" />
        <h1 className="text-6xl font-heading font-bold mb-4 bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
          404
        </h1>
        <p className="text-xl mb-6 text-muted-foreground">Page not found</p>
        <p className="text-sm text-muted-foreground mb-8">
          The route <code className="bg-white/10 px-2 py-1 rounded">{location.pathname}</code> doesn't exist.
        </p>
        <Button variant="neon" onClick={() => navigate('/')}>
          <Home className="mr-2 h-4 w-4" />
          Return to Home
        </Button>
      </GlassCard>
    </div>
  );
};

export default NotFound;
