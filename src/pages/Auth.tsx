import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { toast } from 'sonner';
import { ArrowLeft, LogIn, UserPlus, KeyRound } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();
  const { login, signup, selectedRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ email: '', password: '', name: '', confirmPassword: '' });

  if (!selectedRole) {
    navigate('/');
    return null;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let success = false;
      
      if (loginMethod === 'otp') {
        // Mock OTP validation (in real app, this would verify with backend)
        if (otpValue === '123456') {
          success = await login(loginForm.email, 'mock-password', selectedRole);
        } else {
          toast.error('Invalid OTP', {
            description: 'Please enter the correct OTP (123456 for demo)'
          });
          setIsLoading(false);
          return;
        }
      } else {
        success = await login(loginForm.email, loginForm.password, selectedRole);
      }

      if (success) {
        toast.success('Login successful!', {
          description: `Welcome back, ${selectedRole} user`
        });
        navigate(`/${selectedRole}`);
      } else {
        toast.error('Login failed', {
          description: 'Invalid credentials. Please check your email and password.'
        });
      }
    } catch (error) {
      toast.error('An error occurred', {
        description: 'Please try again later'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (signupForm.password !== signupForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const success = await signup(signupForm.email, signupForm.password, signupForm.name, selectedRole);
      if (success) {
        toast.success('Account created!', {
          description: `Welcome, ${signupForm.name}`
        });
        navigate(`/${selectedRole}`);
      } else {
        toast.error('Signup failed', {
          description: 'Only Admin can create new accounts in this demo'
        });
      }
    } catch (error) {
      toast.error('An error occurred', {
        description: 'Please try again later'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const roleColors = {
    admin: 'cyan',
    nursing: 'magenta',
    lab: 'blue',
    response: 'lime'
  };

  const color = roleColors[selectedRole];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Change Role
        </Button>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard glowColor={color as any}>
            <div className="text-center mb-6">
              <h2 className="text-3xl font-heading font-bold mb-2">
                {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Access
              </h2>
              <p className="text-sm text-muted-foreground">
                Enter your credentials to continue
              </p>
            </div>

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </TabsTrigger>
                <TabsTrigger value="signup">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Sign Up
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={loginMethod === 'password' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLoginMethod('password')}
                      className="flex-1"
                    >
                      Password
                    </Button>
                    <Button
                      type="button"
                      variant={loginMethod === 'otp' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLoginMethod('otp')}
                      className="flex-1"
                    >
                      <KeyRound className="mr-2 h-4 w-4" />
                      OTP
                    </Button>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder={`${selectedRole}@hospital.local`}
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                        required
                        className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                      />
                    </div>

                    {loginMethod === 'password' ? (
                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="••••••••"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                          required
                          className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                        />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label htmlFor="login-otp">Enter OTP</Label>
                        <div className="flex justify-center">
                          <InputOTP maxLength={6} value={otpValue} onChange={setOtpValue}>
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                              <InputOTPSlot index={3} />
                              <InputOTPSlot index={4} />
                              <InputOTPSlot index={5} />
                            </InputOTPGroup>
                          </InputOTP>
                        </div>
                        <p className="text-xs text-muted-foreground text-center">
                          Use OTP: 123456 for demo
                        </p>
                      </div>
                    )}

                    <Button type="submit" variant="neon" className="w-full" disabled={isLoading}>
                      {isLoading ? 'Logging in...' : 'Login'}
                    </Button>

                    {loginMethod === 'password' && (
                      <p className="text-xs text-muted-foreground text-center mt-4">
                        Demo: admin@hospital.local / admin123
                      </p>
                    )}
                  </form>
                </div>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="Dr. John Doe"
                      value={signupForm.name}
                      onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="user@hospital.local"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-confirm">Confirm Password</Label>
                    <Input
                      id="signup-confirm"
                      type="password"
                      placeholder="••••••••"
                      value={signupForm.confirmPassword}
                      onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                      required
                      className="bg-white/5 dark:bg-white/5 border-primary/20 dark:border-white/10"
                    />
                  </div>
                  <Button type="submit" variant="neon" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Creating account...' : 'Create Account'}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Note: Only Admin accounts can create new users in this demo
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
