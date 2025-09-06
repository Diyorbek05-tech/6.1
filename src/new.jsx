import konino from "./assets/img/konino.png";

const New = () => {
  const products = [1, 2, 3, 4]; 

  return (
    <section className="py-5">
      <div className="flex justify-between items-center">
        <h2 className="text-[#303030] text-[42px]">Новинки</h2>
        <a className="text-[#46C578] hover:underline" href="#">
          Смотреть все
        </a>
      </div>

      <div className="py-4 grid grid-cols-1 md:grid-cols-4 gap-6">
        {products.map((id) => (
          <div key={id} className="flex flex-col gap-2">
            <img src={konino} alt="Конина" />
            <h4 className="text-[#000000] text-[18px]">
              Конина тушеная Улан, есть возможность в 2 строки
            </h4>
            <p className="text-[#46C578] text-[15px]">В наличии: 11 шт.</p>
            <h2 className="pb-[30px] text-[#303030] text-[15px]">Вес: 130гр</h2>
            <p className="text-[#D6D5D5] text-[18px]">28 030 тг.</p>
            <div className="flex items-center gap-2">
              <h3 className="text-[#303030] text-[24px]">24 320 тг.</h3>
              <button className="bg-[#46C578] rounded-lg px-4 py-2 text-white text-[15px]">
                В корзину
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default New;
