import SmoothScroll from "./components/SmoothScroll";
import CursorFollower from "./components/CursorFollower";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Works from "./components/Works";
import Services from "./components/Services";
import Journal from "./components/Journal";
import Footer from "./components/Footer";
import Dock from "./components/Dock";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CursorFollower />
      <main className="flex flex-col">
        <Hero />
        <Philosophy />
        <Works />
        <Services />
        <Journal />
        <Footer />
      </main>
      <Dock />
    </>
  );
}
