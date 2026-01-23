import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Solutions from "./components/Solutions";
import Cases from "./components/Cases";
import Process from "./components/Process";
import Differentials from "./components/Differentials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";

export default function Home() {
  return (
    <>
      <ProgressBar />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Solutions />
        <Cases />
        <Process />
        <Differentials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
