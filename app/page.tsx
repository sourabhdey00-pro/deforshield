import Nav from "@/components/Nav";
import Landing from "@/components/Landing";
import Dashboard from "@/components/Dashboard";
import AIDetection from "@/components/AIDetection";
import AfforestationPlanner from "@/components/AfforestationPlanner";
import Workflow from "@/components/Workflow";
import About from "@/components/About";
import AlertToast from "@/components/AlertToast";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#0a1f14" }} className="min-h-screen">
      <Nav />
      <Landing />
      <Dashboard />
      <AIDetection />
      <AfforestationPlanner />
      <Workflow />
      <About />
      <AlertToast />
    </main>
  );
}
