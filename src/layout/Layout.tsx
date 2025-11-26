import { Outlet } from "react-router-dom";
import Footer from "../components/common-components/Footer";

function Layout() {
    return ( 
        <>
          <Outlet/>
          <Footer/>
        </>
     );
}

export default Layout;