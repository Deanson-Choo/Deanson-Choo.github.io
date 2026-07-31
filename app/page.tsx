import Seperator from "../components/Seperator";
import Home from "../components/screens/Home";
import About from "../components/screens/About";
import Skills from "../components/screens/Skills";
import Projects from "../components/screens/Projects";
import Contact from "../components/screens/Contact";

export default function Page() {
  return (
    <div className="overflow-y-auto">
      <Home />
      <Seperator />
      <About />
      <Seperator />
      <Skills />
      <Seperator />
      <Projects />
      <Seperator />
      <Contact />
    </div>
  );
}
