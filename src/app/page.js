import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pipeline from "@/components/Pipeline";
import Research from "@/components/Research";
import WorkSection from "@/components/WorkSection";
// import ProjectSphere from "@/components/ProjectSphere"; // 3D sphere — disabled for now
import Experience from "@/components/Experience";
import Capabilities from "@/components/Capabilities";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Preetish Ubhrani",
    jobTitle: "AI/ML Developer and Independent AI Researcher",
    url: "https://preetish-ubhrani-portfolio.vercel.app/",
    sameAs: ["https://github.com/ubhranipreetish", "https://www.linkedin.com/in/preetish-ubhrani/"],
    knowsAbout: ["Autonomous agents", "AI reliability", "Machine learning", "Full-stack development"],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <SmoothScroll />
      <Navbar />
      <main id="main">
        <Hero />
        <Pipeline />
        <Research />
        <WorkSection />
        {/* <ProjectSphere /> */}
        <Experience />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
