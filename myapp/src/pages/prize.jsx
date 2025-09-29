import React from 'react'

import img1 from "../assets/4a5551407ae7f2c406090ccfc4bf04d72e37d218.png"
import img2 from "../assets/c01ba0a35d4fdf6d623093ccda8ec091d7cae529.png"

const Prize = () => {
  return (
    <>
      <div>
        <img
          className="w-full object-cover max-h-[320px] mt-[-60px]"
          src={img1}
          alt=""
        />
      </div>

      <div className="md:ml-[30px] md:text-start text-center">
        <p className="text-4xl mb-[30px] mt-[20px]">Лицензии и сертификаты</p>
        <p className="text-2xl">
          Руф Профи – Российская строительная компания, реализующая <br />{" "}
          работы нефтегазового и электроэнергетического комплекса, <br />{" "}
          промышленного и гражданского строительства.
        </p>
      </div>

      <section className="mt-[100px] flex flex-wrap justify-center gap-6 px-4">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="border border-black w-full md:w-[48%] flex flex-col md:flex-row items-center justify-between p-4 md:h-[250px]"
          >
            <p className="text-xl md:text-2xl mb-4 md:mb-0">Лицензия ФСБ</p>
            <img
              src={img2}
              alt=""
              className="w-[100px] md:w-[120px] h-auto object-contain"
            />
          </div>
        ))}
      </section>
    </>
  );
}

export default Prize
