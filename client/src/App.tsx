import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AuthPage from "@/pages/auth";
import EventDetails from "@/pages/event-details";
import OrganizerDashboard from "@/pages/dashboard/organizer";
import AdminDashboard from "@/pages/admin/dashboard";
import MyTickets from "@/pages/my-tickets";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/events/:id" component={EventDetails} />

      {/* Protected Routes */}
      <ProtectedRoute 
        path="/my-tickets" 
        component={MyTickets} 
        allowedRoles={['user', 'organization', 'admin']} 
      />
      
      <ProtectedRoute 
        path="/dashboard" 
        component={OrganizerDashboard} 
        allowedRoles={['organization', 'admin']} 
      />

      <ProtectedRoute 
        path="/admin" 
        component={AdminDashboard} 
        allowedRoles={['admin']} 
      />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
