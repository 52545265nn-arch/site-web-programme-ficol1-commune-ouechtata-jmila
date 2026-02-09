import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Financial from "./pages/Financial";
import Projects from "./pages/Projects";
import FinancialPage from "./pages/FinancialPage";
import ParcAbout from "./pages/ParcAbout";
import ParcGallery from "./pages/ParcGallery";
import ParcFinancial from "./pages/ParcFinancial";
import InfraAbout from "./pages/InfraAbout";
import InfraGallery from "./pages/InfraGallery";
import InfraFinancial from "./pages/InfraFinancial";
import MaterielAbout from "./pages/MaterielAbout";
import MaterielGallery from "./pages/MaterielGallery";
import MaterielFinancial from "./pages/MaterielFinancial";
import ApplicationsAbout from "./pages/ApplicationsAbout";
import ApplicationsGallery from "./pages/ApplicationsGallery";
import ApplicationsFinancial from "./pages/ApplicationsFinancial";
import RoadsAbout from "./pages/RoadsAbout";
import RoadsPistes from "./pages/RoadsPistes";
import RoadsFinancial from "./pages/RoadsFinancial";
import AboutFICOL from "./pages/AboutFICOL";
import ProgressHV from "./pages/ProgressHV";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/"} component={Home} />
      <Route path={"/projects"} component={Projects} />
      <Route path="/project/:id/financial" component={FinancialPage} />
      <Route path={"/about"} component={About} />
      <Route path={"/gallery"} component={ProgressHV} />
      <Route path={"/financial"} component={Financial} />
      <Route path={"/parc-about"} component={ParcAbout} />
      <Route path={"/parc-gallery"} component={ParcGallery} />
      <Route path={"/parc-financial"} component={ParcFinancial} />
      <Route path={"/infrastructure-about"} component={InfraAbout} />
      <Route path={"/infrastructure-gallery"} component={InfraGallery} />
      <Route path={"/infrastructure-financial"} component={InfraFinancial} />
      <Route path={"/materiel-proprete-about"} component={MaterielAbout} />
      <Route path={"/materiel-proprete-gallery"} component={MaterielGallery} />
      <Route path={"/materiel-proprete-financial"} component={MaterielFinancial} />
      <Route path={"/applications-about"} component={ApplicationsAbout} />
      <Route path={"/applications-gallery"} component={ApplicationsGallery} />
      <Route path={"/Progression-hv"} component={ProgressHV} />
      <Route path={"/applications-financial"} component={ApplicationsFinancial} />
      <Route path={"/roads-about"} component={RoadsAbout} />
      <Route path="/roads-pistes" component={RoadsPistes} />
      <Route path={"/roads-financial"} component={RoadsFinancial} />
      <Route path={"/about-ficol"} component={AboutFICOL} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;