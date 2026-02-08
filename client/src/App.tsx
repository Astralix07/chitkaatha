import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import CreateChit from "@/pages/CreateChit";
import ViewChits from "@/pages/ViewChits";
import ChitDetail from "@/pages/ChitDetail";
import Members from "@/pages/Members";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/create-chit" component={CreateChit} />
      <Route path="/view-chits" component={ViewChits} />
      <Route path="/chit/:id" component={ChitDetail} />
      <Route path="/members" component={Members} />
      <Route component={NotFound} />
    </Switch>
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
