import Header from "./components/layout/Header";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import Problems from "./components/landing/Problems";
import HowItWorks from "./components/landing/HowItWorks";
import HowItHelps from "./components/landing/HowItHelps";
import Benchmarks from "./components/landing/Benchmarks";
import PythonSDK from "./components/landing/PythonSDK";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Problems />
      <HowItWorks />
      <HowItHelps />
      <Benchmarks />
      <PythonSDK />
      <Footer />
    </main>
  );
}
