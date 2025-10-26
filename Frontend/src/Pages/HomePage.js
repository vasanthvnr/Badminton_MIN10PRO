import Home from "../Components/Home";
import Insta from "../Components/Insta";
import NavBar from "../Components/NavBar";
import Prepare from "../Components/Prepare";
import Program from "../Components/Program";
import Footer from "../Components/Foot";

function HomePage() {
   return (
      <>
         <NavBar />
         <Home />
         <Program />
         <Prepare />
         <Insta />
         <Footer />
      </>
   );

}
export default HomePage;