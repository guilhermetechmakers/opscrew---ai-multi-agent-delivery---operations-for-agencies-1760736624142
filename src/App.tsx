import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

// Pages
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import Dashboard from "@/pages/Dashboard";
import IntakeChat from "@/pages/IntakeChat";
import ProposalEditor from "@/pages/ProposalEditor";
import ProjectProvisioning from "@/pages/ProjectProvisioning";
import ProjectBoard from "@/pages/ProjectBoard";
import CommsMeeting from "@/pages/CommsMeeting";
import ResearchCopilot from "@/pages/ResearchCopilot";
import LaunchRelease from "@/pages/LaunchRelease";
import ClientPortal from "@/pages/ClientPortal";
import HandoverKB from "@/pages/HandoverKB";
import SupportSLA from "@/pages/SupportSLA";
import Settings from "@/pages/Settings";
import AdminDashboard from "@/pages/AdminDashboard";
import DocsHelp from "@/pages/DocsHelp";
import PricingCheckout from "@/pages/PricingCheckout";
import NotFound from "@/pages/NotFound";

// React Query client with optimal defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="opscrew-theme">
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/pricing" element={<PricingCheckout />} />
              <Route path="/docs" element={<DocsHelp />} />
              
              {/* Dashboard Routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/intake" element={<IntakeChat />} />
              <Route path="/dashboard/proposals" element={<ProposalEditor />} />
              <Route path="/dashboard/provisioning" element={<ProjectProvisioning />} />
              <Route path="/dashboard/projects/:id" element={<ProjectBoard />} />
              <Route path="/dashboard/comms" element={<CommsMeeting />} />
              <Route path="/dashboard/research" element={<ResearchCopilot />} />
              <Route path="/dashboard/launch" element={<LaunchRelease />} />
              <Route path="/dashboard/handover" element={<HandoverKB />} />
              <Route path="/dashboard/support" element={<SupportSLA />} />
              <Route path="/dashboard/settings" element={<Settings />} />
              <Route path="/dashboard/admin" element={<AdminDashboard />} />
              
              {/* Client Portal Routes */}
              <Route path="/portal/:projectId" element={<ClientPortal />} />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Toaster />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
