
import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import About from "./components/home/About";
import MenuPreview from "./components/home/MenuPreview";
import Experience from "./components/home/Experience";
import Reservation from "./components/home/Reservation";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuPreview />
        <Experience/>
        <Reservation />
      </main>
    </>
  );
}

export default App;
