import React from "react";
import img1 from "../assets/ae4a6a0616fdc1cdf442363fc17ae21b5ff10d4b (1).jpg";
import img2 from "../assets/item.png";
import img3 from "../assets/item1.png";
import img4 from "../assets/item2.png";
import img5 from "../assets/item3.png";
import img6 from "../assets/Frame 39835.png"
import img7 from "../assets/g5.png"
import img8 from "../assets/1eb86cf83f492581a5e8e1b5bc080f5da846fc96.png"
import img9 from "../assets/049011c1d654bd091fedb5f42e6d4650ddfd2545 (1).png"
import img10 from "../assets/9268bf638b567d076c4ae52e55d045279bd3b845.png"
import img11 from "../assets/a818ac52f8ade08ae2c9859b59e8ee08643bf019.png"
import img12 from "../assets/fd20e9b91906a714f34e66fe3b4762776efb400f.png"
import img13 from "../assets/66b2ddc75b7a7b2aec20e08a5a9288293ef3238a.png"

const Home = () => {
  return (
    <>
      <div>
        <img
          className="w-full object-cover max-h-[800px] mt-[-60px]"
          src={img1}
          alt=""
        />
      </div>

      <div className="mt-[-300px] md:mt-[-500px] px-4 text-white">
        <p className="text-4xl md:text-6xl lg:text-[80px] text-right mr-4 md:mr-[10%]">
          01
        </p>
        <p className="text-3xl md:text-5xl lg:text-[100px] mt-4">
          Нефтегазового <br /> комплекса
        </p>
      </div>

      <p className="text-3xl md:text-5xl lg:text-[60px] md:mt-[300px] ml-4 md:ml-[50px] mt-[200px]">
        Сферы деятельности
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-10 px-4">
        <img
          className="w-full max-w-[350px] h-[400px] object-cover"
          src={img2}
          alt=""
        />
        <img
          className="w-full max-w-[350px] h-[400px] object-cover"
          src={img3}
          alt=""
        />
        <div className="flex flex-col gap-4">
          <img
            className="w-full max-w-[350px] h-[200px] object-cover"
            src={img4}
            alt=""
          />
          <img
            className="w-full max-w-[350px] h-[200px] object-cover"
            src={img5}
            alt=""
          />
        </div>
      </div>

      <p className="text-3xl md:text-5xl lg:text-[60px] mt-[100px] ml-4 md:ml-[50px]">
        Руф Профи это
      </p>

      <div className="flex flex-col md:flex-row justify-center items-center gap-8 mt-[50px] px-4">
        <div className="w-full max-w-[320px] h-[auto] border-[2px] p-4 border-black">
          <p className="text-5xl text-[#EC1A12] mb-4">11</p>
          <p className="text-xl mb-2">Лет стабильной работы</p>
          <p className="text-sm">
            Компания официально начала работу 27 июля 2011 года.
          </p>
        </div>

        <div className="w-full max-w-[320px] h-[auto] border-[2px] p-4 border-black">
          <p className="text-5xl text-[#EC1A12] mb-4">290</p>
          <p className="text-xl mb-2">Лет стабильной работы</p>
          <p className="text-sm">
            Компания официально начала работу 27 июля 2011 года.
          </p>
        </div>

        <div className="w-full max-w-[320px] h-[auto] border-[2px] p-4 border-black">
          <p className="text-5xl text-[#5B7BBB] mb-4">54</p>
          <p className="text-xl mb-2">Лет стабильной работы</p>
          <p className="text-sm">
            Компания официально начала работу 27 июля 2011 года.
          </p>
        </div>
      </div>

      <section className="mt-[100px]">
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <img
            src={img6}
            alt="Image 6"
            className="w-full max-w-xs md:max-w-sm"
          />
          <img
            src={img7}
            alt="Image 7"
            className="w-full max-w-xs md:max-w-sm"
          />
        </div>
      </section>

      <section className="mt-[150px] flex justify-center gap-[50px] flex-wrap">
        <div className="w-[380px] h-[700px] shadow-2xl">
          <img src={img8} className="w-[90%] m-auto" alt="" />
          <div className="pl-[20px]">
            <p className="text-[18px] mt-[20px]">
              Капитальный ремонт котлов котельной НПС "Любецкая". Самарское РНУ
            </p>
            <br />
            <p className="text-[#7A869C]">Направление</p>
            <p>Нефтегаз </p>
            <br />
            <p className="text-[#7A869C]">Срок реализации </p>
            <p>05.04.2021 – 10.08.2021</p>
            <br />
            <p className="text-[#7A869C]">Заказчик</p>
            <p>АО «Транснефть-Приволга»</p>
            <br />
            <p className="text-[#7A869C]">Местоположение</p>
            <p>Самарская область</p>
            <br />
          </div>
        </div>
        <div className="w-[380px] h-[700px] shadow-2xl">
          <img src={img9} className="w-[90%] m-auto" alt="" />
          <div className="pl-[20px]">
            <p className="text-[18px] mt-[20px]">
              Капитальный ремонт котлов котельной НПС "Любецкая". Самарское РНУ
            </p>
            <br />
            <p className="text-[#7A869C]">Направление</p>
            <p>Нефтегаз </p>
            <br />
            <p className="text-[#7A869C]">Срок реализации </p>
            <p>05.04.2021 – 10.08.2021</p>
            <br />
            <p className="text-[#7A869C]">Заказчик</p>
            <p>АО «Транснефть-Приволга»</p>
            <br />
            <p className="text-[#7A869C]">Местоположение</p>
            <p>Самарская область</p>
            <br />
          </div>
        </div>
        <div className="w-[380px] h-[700px] shadow-2xl">
          <img src={img10} className="w-[90%] m-auto" alt="" />
          <div className="pl-[20px]">
            <p className="text-[18px] mt-[20px]">
              Капитальный ремонт котлов котельной НПС "Любецкая". Самарское РНУ
            </p>
            <br />
            <p className="text-[#7A869C]">Направление</p>
            <p>Нефтегаз </p>
            <br />
            <p className="text-[#7A869C]">Срок реализации </p>
            <p>05.04.2021 – 10.08.2021</p>
            <br />
            <p className="text-[#7A869C]">Заказчик</p>
            <p>АО «Транснефть-Приволга»</p>
            <br />
            <p className="text-[#7A869C]">Местоположение</p>
            <p>Самарская область</p>
            <br />
          </div>
        </div>
        <div className="w-[380px] h-[700px] shadow-2xl">
          <img src={img11} className="w-[90%] m-auto" alt="" />
          <div className="pl-[20px]">
            <p className="text-[18px] mt-[20px]">
              Капитальный ремонт котлов котельной НПС "Любецкая". Самарское РНУ
            </p>
            <br />
            <p className="text-[#7A869C]">Направление</p>
            <p>Нефтегаз </p>
            <br />
            <p className="text-[#7A869C]">Срок реализации </p>
            <p>05.04.2021 – 10.08.2021</p>
            <br />
            <p className="text-[#7A869C]">Заказчик</p>
            <p>АО «Транснефть-Приволга»</p>
            <br />
            <p className="text-[#7A869C]">Местоположение</p>
            <p>Самарская область</p>
            <br />
          </div>
        </div>
        <div className="w-[380px] h-[700px] shadow-2xl">
          <img src={img12} className="w-[90%] m-auto" alt="" />
          <div className="pl-[20px]">
            <p className="text-[18px] mt-[20px]">
              Капитальный ремонт котлов котельной НПС "Любецкая". Самарское РНУ
            </p>
            <br />
            <p className="text-[#7A869C]">Направление</p>
            <p>Нефтегаз </p>
            <br />
            <p className="text-[#7A869C]">Срок реализации </p>
            <p>05.04.2021 – 10.08.2021</p>
            <br />
            <p className="text-[#7A869C]">Заказчик</p>
            <p>АО «Транснефть-Приволга»</p>
            <br />
            <p className="text-[#7A869C]">Местоположение</p>
            <p>Самарская область</p>
            <br />
          </div>
        </div>
        <div className="w-[380px] h-[700px] shadow-2xl">
          <img src={img13} className="w-[90%] m-auto" alt="" />
          <div className="pl-[20px]">
            <p className="text-[18px] mt-[20px]">
              Капитальный ремонт котлов котельной НПС "Любецкая". Самарское РНУ
            </p>
            <br />
            <p className="text-[#7A869C]">Направление</p>
            <p>Нефтегаз </p>
            <br />
            <p className="text-[#7A869C]">Срок реализации </p>
            <p>05.04.2021 – 10.08.2021</p>
            <br />
            <p className="text-[#7A869C]">Заказчик</p>
            <p>АО «Транснефть-Приволга»</p>
            <br />
            <p className="text-[#7A869C]">Местоположение</p>
            <p>Самарская область</p>
            <br />
          </div>
        </div>
      </section>

      <section>
        <button className="w-[150px] h-[45px] bg-[#AB413D] text-white md:ml-[45%] mt-[100px] ml-[30%]">
          Все объекты
        </button>
      </section>

      <p className="text-3xl md:text-5xl lg:text-[60px] mt-[100px] ml-4 md:ml-[50px]">
        Лицензии и сертификаты
      </p>

      <section className="mt-24 flex flex-col md:flex-row justify-between gap-8 px-4">
        <div className="w-full md:w-1/2">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <div key={i}>
                <hr className="border-t-2 text-gray-700 h-[10px] my-5 w-full" />
                <div className="flex items-center gap-2 mt-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4d4d4d"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-file-text-icon lucide-file-text"
                  >
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                  <p className="text-2xl">Лицензия МЧС</p>
                </div>
              </div>
            ))}
        </div>

        <div className="w-full md:w-1/2">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <div key={i}>
                <hr className="border-t-2 text-gray-700 h-[10px] my-5 w-full" />
                <div className="flex items-center gap-2 mt-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4d4d4d"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-file-text-icon lucide-file-text"
                  >
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                  <p className="text-2xl">Лицензия МЧС</p>
                </div>
              </div>
            ))}
        </div>
      </section>

      

    </>
  );
};

export default Home;
