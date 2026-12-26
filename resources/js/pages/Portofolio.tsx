import Header from "../components/layout/Header";
import Hero from "../components/sections/Hero";
import FactRow from "../components/sections/FactRow";
import Projects from "@/components/sections/Projects";
import Expertise from "@/components/sections/Expertise";

export default function Portofolio() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <FactRow />
                <Projects />
                <Expertise />
            </main>
        </>
    );
}