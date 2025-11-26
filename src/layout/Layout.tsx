import { Outlet } from "react-router-dom";
import Footer from "../components/common-components/Footer";
import Navigation from "../components/common-components/Navigation";

function Layout() {
    return ( 
        <>
          <Navigation/>
          <Outlet/>
          <Footer/>
        </>
     );
}

export default Layout;