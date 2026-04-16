import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import Home from "./pages/home";
import Services from "./pages/services";
import Pricing from "./pages/pricing";
import About from "./pages/about";
import Contact from "./pages/contact";

function ScrollToTop() {
  // Scroll to top on route change
  if (typeof window !== "undefined") {
    window.scrollTo(0, 0);
  }
  return null;
}

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route>
          <Home />
        </Route>
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
