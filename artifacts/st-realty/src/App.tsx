import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Commercial from "./pages/Commercial";
import Kirk from "./pages/Kirk";
import Team from "./pages/Team";
import Stewart from "./pages/Stewart";
import Burnett from "./pages/Burnett";
import Claudiu from "./pages/Claudiu";
import Casey from "./pages/Casey";
import Tony from "./pages/Tony";
import Domini from "./pages/Domini";
import Danielle from "./pages/Danielle";
import Jack from "./pages/Jack";
import PrivacyPolicy from "./pages/PrivacyPolicy";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/commercial" component={Commercial} />
          <Route path="/kirk" component={Kirk} />
          <Route path="/team" component={Team} />
          <Route path="/team/stewart" component={Stewart} />
          <Route path="/team/burnett" component={Burnett} />
          <Route path="/team/claudiu" component={Claudiu} />
          <Route path="/team/casey" component={Casey} />
          <Route path="/team/tony" component={Tony} />
          <Route path="/team/domini" component={Domini} />
          <Route path="/team/danielle" component={Danielle} />
          <Route path="/team/jack" component={Jack} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
