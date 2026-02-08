import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useStore } from "@/lib/store";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import Landing from "@/pages/Landing";
import CreateChit from "@/pages/CreateChit";
import ViewChits from "@/pages/ViewChits";
import ChitDetail from "@/pages/ChitDetail";
import Members from "@/pages/Members";

function Router() {
  const { isAuthenticated } = useStore();

  return (
    <Switch>
      <Route path="/login" component={Landing} />
      
      {/* Protected Routes */}
      <Route path="/">
        {!isAuthenticated ? <Redirect to="/login" /> : <Home />}
      </Route>
      <Route path="/create-chit">
        {!isAuthenticated ? <Redirect to="/login" /> : <CreateChit />}
      </Route>
      <Route path="/view-chits">
        {!isAuthenticated ? <Redirect to="/login" /> : <ViewChits />}
      </Route>
      <Route path="/chit/:id">
        {!isAuthenticated ? <Redirect to="/login" /> : <ChitDetail />}
      </Route>
      <Route path="/members">
        {!isAuthenticated ? <Redirect to="/login" /> : <Members />}
      </Route>
      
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
