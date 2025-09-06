import konino from "./assets/img/konino.png";

const Product = () => {
  return (
    <section className="py-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[#303030] text-[42px]">Популярные товары</h2>
        <a className="text-[#46C578] hover:underline" href="#">
          Смотреть все
        </a>
      </div>

      <div className="border-b pb-4 grid grid-cols-1 gap-6 md:grid-cols-4">
        <div className="flex flex-col gap-2">
          <img src={konino} alt="Товар" />
          <h4 className="text-[#000000] text-[18px]">
            Конина тушеная Улан, есть возможность в 2 строки
          </h4>
          <p className="text-[#46C578] text-[15px]">В наличии: 11 шт.</p>
          <h2 className="pb-[30px] text-[#303030] text-[15px]">Вес: 130гр</h2>
          <p className="text-[#D6D5D5] text-[18px]">28 030 тг.</p>
          <div className="flex items-center gap-2">
            <h3 className="text-[#FF3D3D] text-[24px]">24 320 тг.</h3>
            <button className="bg-[#46C578] text-white rounded-lg px-4 py-2 text-[15px]">
              В корзину
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
