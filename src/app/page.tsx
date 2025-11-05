// pages/index.tsx
import Layout from "../components/layout/Layout";
import Contact from "../components/sections/Contact";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Services />
      <Contact />
    </Layout>
  );
}
