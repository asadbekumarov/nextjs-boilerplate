import React from "react";

// Components
import Hero from "@/components/features/home/hero/Hero";
import News from "@/components/features/home/news/News";
// import Tournaments from "@/components/features/home/tournaments/Tournaments";

const HomePage: React.FC = () => {
    return (
        <main>
            <Hero />
            <News />
            {/* <Tournaments /> */}
        </main>
    );
};

export default HomePage;
