import { Outlet } from "react-router-dom";
import Footer from "../components/common-components/Footer";
import Navigation from "../components/common-components/Navigation";
import Hero from "../components/Hero";
import BackgroundWrapper from "../components/BackgroundWrapper";
import Projects from "../components/Projects";

function Layout() {
    return ( 
        <>
          <Navigation/>
          <Outlet/>
          <BackgroundWrapper>
            <Hero />
            <Projects />
          </BackgroundWrapper>
          
          <Footer/>
        </>
     );
}

export default Layout;