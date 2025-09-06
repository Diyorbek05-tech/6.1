import conex from "./assets/img/convex.png"
import { MdMenu } from "react-icons/md";
import lokatsiya from "./assets/img/Location.svg";
import turt from "./assets/img/4.png";
import card from "./assets/img/cart.png";
import un from "./assets/img/12.png";
const Header = () => {
    return <section className="mx-auto">
<div className="flex justify-between items-center md:hidden">
    <div><img src={conex} alt="" /></div>
   <MdMenu className="w-[200px]"/>
   
</div>
 <div className="hidden md:flex md:justify-between items-center ">
        <div><img src={conex} alt="" /></div>
        <div className="flex flex-col gap-1 items-center">
            <h3 className="text-[#A7AED2] text-[14px]">Бесплатный звонок</h3>
        <p className="text-[#303030] text-[18px]">8 800 080 5011</p>
        </div>
        <input className="border text-center rounded-[30px]" type="text" placeholder="Поиск товаров" />
        <div className="flex gap-2">
            <div><img src={lokatsiya} alt="" /></div>
            <div>
              <img src={turt} alt="" />
              <p className="text-[#A7AED2] text-[12px]">Нур-Султан</p>
            </div>
        </div>
        <button className=" border p-4  rounded-[10px] text-[#000000] text-[16px] !px-4 !py-2">Войти</button>
    </div>
    <hr />

    <div className="hidden md:flex justify-between items-center gap-2 !p-4">
        <a href="./index.html">Продукты </a>
        <a href="">Еда быстрого приготовления</a>
        <a href="">Консервы</a>
        <a href="">Напитки</a>
        <a href="">Бытовая химия</a>
        <a href="">Уход за собой</a>
        <a href="">Еще</a>
        <div className="flex items-center bg-[#46C578] gap-2 rounded-[10px] !px-4">
            <img src={card} alt="" />
            <div>
                <h4 className="text-[#FFFFFF] text-4">Корзина</h4>
                <p className="text-[#FFFFFFA6] text-[12px] ">2 400 г.</p>
            </div>
            <button className="bg-[#74D69A] text-[#FFFFFF] rounded-lg !p-4">12</button>
        </div>
    </div>

    </section>
}
export default Header;