import Header from "./components/layout/Header";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import Problems from "./components/landing/Problems";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Problems />
    </main>
  );
}
