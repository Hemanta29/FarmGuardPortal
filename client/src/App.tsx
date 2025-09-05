import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";

// Import pages
import Dashboard from "@/pages/dashboard";
import Farms from "@/pages/farms";
import Animals from "@/pages/animals";
import Treatments from "@/pages/treatments";
import Compliance from "@/pages/compliance";
import Analytics from "@/pages/analytics";
import QRScanner from "@/pages/qr-scanner";
import VoiceAssistant from "@/pages/voice-assistant";
import FarmDetails from "@/pages/farm-details";
import AnimalDetails from "@/pages/animal-details";
import AddTreatment from "@/pages/add-treatment";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={() => <Redirect to="/dashboard" />} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/farms" component={Farms} />
        <Route path="/farms/:id" component={FarmDetails} />
        <Route path="/animals" component={Animals} />
        <Route path="/animals/:id" component={AnimalDetails} />
        <Route path="/treatments" component={Treatments} />
        <Route path="/add-treatment" component={AddTreatment} />
        <Route path="/compliance" component={Compliance} />
        <Route path="/analytics" component={Analytics} />
        <Route path="/qr-scanner" component={QRScanner} />
        <Route path="/voice-assistant" component={VoiceAssistant} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
