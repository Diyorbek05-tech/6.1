import Showcase from "./showcase";
import Header from "./header";
import Aav from "./aav";
import Chegirma from "./chegirma"
import New from "./new";
import Product from "./product"
import Footer from "./footer"
import cart_img from "./assets/img/cat.jpg"
import { CiHeart } from "react-icons/ci";
import { Fragment } from "react";
const App = () => {
  let a = 22;
  return <div>
  <div className="w-full !p-4 md:!p-[80px]">
    <Header />
    <Aav />
    <Chegirma />
    <New/>
    <Product/>
    <Footer /> 
  </div>
  </div>
}
export default App;