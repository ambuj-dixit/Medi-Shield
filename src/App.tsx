import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Pages
import RoleSelection from "./pages/RoleSelection";
import Auth from "./pages/Auth";
import AdminDashboard from "./pages/AdminDashboard";
import NursingDashboard from "./pages/NursingDashboard";
import LabDashboard from "./pages/LabDashboard";
import ResponseDashboard from "./pages/ResponseDashboard";
import Patients from "./pages/Patients";
import PatientDetail from "./pages/PatientDetail";
import Labs from "./pages/Labs";
import LabDetail from "./pages/LabDetail";
import Alerts from "./pages/Alerts";
import AlertDetail from "./pages/AlertDetail";
import Map from "./pages/Map";
import Settings from "./pages/Settings";
import Devices from "./pages/Devices";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-right" />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<RoleSelection />} />
            <Route path="/auth" element={<Auth />} />

            {/* Protected Role-Specific Dashboards */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/nursing"
              element={
                <ProtectedRoute allowedRoles={['nursing']}>
                  <NursingDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lab"
              element={
                <ProtectedRoute allowedRoles={['lab']}>
                  <LabDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/response"
              element={
                <ProtectedRoute allowedRoles={['response']}>
                  <ResponseDashboard />
                </ProtectedRoute>
              }
            />

            {/* Shared Pages */}
            <Route path="/patients" element={<ProtectedRoute allowedRoles={['admin', 'nursing', 'lab', 'response']}><Patients /></ProtectedRoute>} />
            <Route path="/patients/:id" element={<ProtectedRoute allowedRoles={['admin', 'nursing', 'lab', 'response']}><PatientDetail /></ProtectedRoute>} />
            <Route path="/labs" element={<ProtectedRoute allowedRoles={['admin', 'lab', 'nursing']}><Labs /></ProtectedRoute>} />
            <Route path="/labs/:id" element={<ProtectedRoute allowedRoles={['admin', 'lab', 'nursing']}><LabDetail /></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute allowedRoles={['admin', 'nursing', 'response']}><Alerts /></ProtectedRoute>} />
            <Route path="/alerts/:id" element={<ProtectedRoute allowedRoles={['admin', 'nursing', 'response']}><AlertDetail /></ProtectedRoute>} />
            <Route path="/map" element={<ProtectedRoute allowedRoles={['admin', 'nursing', 'response']}><Map /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute allowedRoles={['admin']}><Settings /></ProtectedRoute>} />
            <Route path="/devices" element={<ProtectedRoute allowedRoles={['admin']}><Devices /></ProtectedRoute>} />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
