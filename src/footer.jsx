import face from "./assets/img/f.svg";
import insta from "./assets/img/insta.svg";
import tvitter from "./assets/img/Twitter.svg";
import plus from "./assets/img/18.png";

const Footer = () => {
  return (
    <footer className="pt-6">
      {/* Top links + phone */}
      <div className="pb-[30px] grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
        <a className="text-[22px] text-[#303030]" href="#">О компании</a>
        <a className="text-[22px] text-[#303030]" href="#">Вопрос-Ответ</a>
        <a className="text-[22px] text-[#303030]" href="#">Новости</a>
        <a className="text-[22px] text-[#303030]" href="#">Контакты</a>
        <a className="text-[22px] text-[#303030]" href="#">Пополнение баланса</a>
        
        <div className="flex flex-col gap-1">
          <p className="text-[#A7AED2] text-[14px]">Бесплатно по Казахстану</p>
          <h3 className="text-[22px] text-[#303030]">8 727 225 50 11</h3>
        </div>
      </div>

      <hr />

      {/* Bottom section */}
      <div className="py-[30px] text-[14px] text-[#121212] grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
        <a href="#">2019 © Convex</a>
        <a href="#">Политика конфиденциальности</a>
        <a href="#">Публичная оферта</a>
        <a href="#">Условия возврата</a>
        
        <div className="flex gap-2">
          <img src={face} alt="Facebook" />
          <img src={insta} alt="Instagram" />
          <img src={tvitter} alt="Twitter" />
        </div>

        <img src={plus} alt="Payment methods" />
      </div>
    </footer>
  );
};

export default Footer;
