import Header from "../components/layout/Header";
import Hero from "../components/sections/Hero";
import FactRow from "../components/sections/FactRow";
import Projects from "@/components/sections/Projects";
import Expertise from "@/components/sections/Expertise";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Portofolio() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <FactRow />
                <Projects />
                <Expertise />
                <About />
                <Contact />
            </main>

            <Footer />

        </>
    );
}