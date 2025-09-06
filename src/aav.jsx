import moshina from "./assets/img/moshena.png";
import osh from "./assets/img/osh.png";
import shikolad from "./assets/img/shikolade.png";
import foiz from "./assets/img/foiz.png";
import sumka from "./assets/img/sumka.png";

const Aav = () => {
  const cards = [
    {
      bg: "bg-[#FA6A6A]",
      img: osh,
      title: "Горячие блюда",
      desc: "Вкуснейшие блюда из 4 ресторанов",
    },
    {
      bg: "bg-[#7BB0FF]",
      img: shikolad,
      title: "Новинки",
      desc: "Новые позиции",
    },
    {
      bg: "bg-[#8470FF]",
      img: foiz,
      title: "Акции",
      desc: "Лучшие цены",
    },
    {
      bg: "bg-[#FDC352]",
      img: sumka,
      title: "Комплекты",
      desc: "Все в одном",
    },
  ];

  return (
    <section>
      {/* 1-qator */}
      <div className="grid grid-cols-1 rounded-lg md:grid-cols-3 mb-6">
        <div className="bg-[#46C578] p-6 md:col-span-1 rounded-lg flex flex-col justify-between">
          <div>
            <h1 className="text-white text-[32px] py-5">
              Всегда свежие молочные продукты
            </h1>
            <p className="text-[#FFFFFFBF] text-[18px]">
              Только качественные товары, за которыми мы всегда следим
            </p>
          </div>
          <button className="border text-[18px] text-white px-4 py-2 mt-10 text-center rounded-lg">
            Подробнее
          </button>
        </div>

        <div className="bg-[#DEDEDE] flex items-center justify-center w-full md:col-span-2 rounded-lg">
          <img src={moshina} alt="Машина" className="w-full h-auto object-contain" />
        </div>
      </div>

      {/* 2-qator */}
      <div className="py-4 gap-3 grid grid-cols-1 md:grid-cols-4">
        {cards.map((item, i) => (
          <div
            key={i}
            className={`${item.bg} flex flex-col items-center justify-between rounded-lg p-4`}
          >
            <img src={item.img} alt={item.title} className="w-full h-auto object-contain" />
            <div className="text-center mt-2">
              <h3 className="text-white text-[24px]">{item.title}</h3>
              <p className="text-[#FFFFFFBF] text-[18px]">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Aav;
