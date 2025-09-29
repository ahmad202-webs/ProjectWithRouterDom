import React from "react";
import { Link, Outlet } from "react-router-dom";
import img1 from "../assets/Frame 39751.png";
import img2 from "../assets/a434fc9f2576a69badf064eff9ae42d5881bb34e.png"

const Layout = () => {
  return (
    <>
      <div className="flex justify-around h-[50px] w-full bg-[#00000072] pt-[10px] fixed top-0 z-10 text-white">
        <img className="w-[200px] h-[40px] mt-[-5px]" src={img1} alt="" />
        <Link to="/">Home</Link>
        <Link to="/work">Сферы деятельности</Link>
        <Link to="/about">О компании </Link>
        <Link to="/prize">Лицензии</Link>
        <Link to="/project">Объекты</Link>
      </div>

      <div className="mt-[60px]">
        <Outlet />
      </div>

      <footer className="relative mt-24">
        <img src={img2} alt="" className="w-full h-auto object-cover" />

        <div className="hidden md:flex absolute inset-0 items-center justify-start px-10 bg-black/40">
          <h1 className="text-5xl lg:text-7xl text-white font-bold">
            Строим будущее <br /> уже сегодня
          </h1>
        </div>

        <div className="md:hidden mt-4 px-4">
          <h1 className="text-xl text-white font-bold text-center bg-black p-4 rounded">
            Строим будущее уже сегодня
          </h1>
        </div>
      </footer>

      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12 md:py-20 flex flex-col md:flex-row md:justify-between">
          {/* Левый блок: логотип + описание */}
          <div className="mb-8 md:mb-0 md:w-1/3">
            <img src={img1} alt="Логотип" className="h-12 w-auto mb-4" />
            <p className="text-sm md:text-base leading-relaxed">
              +7 (846) 254-13-73 443111, <br /> Россия, г. Самара, ул. <br />{" "}
              Урицкого 19, офис 502 <br /> info@roof-prof.ru
            </p>
          </div>

          <div className="mb-8 md:mb-0 md:w-1/3 flex flex-col md:flex-row md:justify-around">
            <div className="mb-6 md:mb-0">
              <h3 className="font-semibold mb-2">Услуги</h3>
              <ul>
                <li>
                  <a href="#" className="hover:underline">
                    Электроэнергетическое строительство
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Нефтегазовый сектор
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Гражданское строительство <br />
                    Промышленное строительство
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Компания</h3>
              <ul>
                <li>
                  <a href="#" className="hover:underline">
                    О нас
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Контакты
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Блог
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:w-1/3">
            <h3 className="font-semibold mb-2">Контакты</h3>
            <p className="text-sm md:text-base mb-4">
              ул. Примерная, 123, г. Город, Страна <br />
              Тел: +123 456 7890 <br />
              Email: info@site.com
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-facebook-icon lucide-facebook"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="hover:text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-instagram-icon lucide-instagram"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="hover:text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-utility-pole-icon lucide-utility-pole"
                >
                  <path d="M12 2v20" />
                  <path d="M2 5h20" />
                  <path d="M3 3v2" />
                  <path d="M7 3v2" />
                  <path d="M17 3v2" />
                  <path d="M21 3v2" />
                  <path d="m19 5-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-4 pb-4">
          <div className="container mx-auto px-4 text-center text-xs md:text-sm">
            © {new Date().getFullYear()} Название компании. Все права защищены.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Layout;
