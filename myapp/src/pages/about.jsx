import React from 'react'
import img1 from "../assets/433628daaf1af56652c3eb7dae0e4f8f530cc6f1.png"
import img2 from "../assets/pics.png"
import img6 from "../assets/Frame 39835.png"
import img7 from "../assets/g5.png"
import b4 from "../assets/b406af2a561f61352e59a268d2675e5f6ee225b2.png"
import re12 from "../assets/Rectangle 12.png"
import imzo from "../assets/dafaa8db33dbc4f48ba5a6856a18c2043c5598ff.png"
import img3 from "../assets/26875106deb360e53d354cabf30a0c82628468e5.png"
import img31 from "../assets/5d4ee8d6a6adfe9953b5b8eec76048a67b55113d.png"
import img32 from "../assets/9ca89c10556146afe5f8dc4740de41250c4ec0cd.png"
import img33 from "../assets/49e1d21aa503b094d78f49ae9af9c274a61f0bdf.png"
import img34 from "../assets/c5836221fb4f3f38d88f7e6ff13fb872c4fb6517.png"
import img35 from "../assets/696ea97972b8e19ee87eb47d9166a7d8f58018da.png"
import img36 from "../assets/2b3cc33cb0926f2204eb60d54505fd24f2c7d0d5.png"
import img37 from "../assets/131e6b38c3e914e06e1728ff24326f93c9a70065.png"
import year1 from "../assets/year.png"
import year2 from "../assets/year2.png"
import year3 from "../assets/year3.png"
const About = () => {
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
        <p className="text-4xl mb-[30px] mt-[20px]">О компании </p>
        <p className="text-2xl">
          Руф Профи – Российская строительная компания, реализующая <br />{" "}
          работы нефтегазового и электроэнергетического комплекса, <br />{" "}
          промышленного и гражданского строительства.
        </p>
      </div>

      <div>
        <img src={img2} className="w-[100%] mt-[100px]" alt="" />
      </div>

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

      <section className="mt-24 bg-[#F1F3F9] py-10 px-4 md:px-20 md:py-20">
        <div className="flex flex-col md:flex-row md:justify-center md:gap-24 items-center">
          <div className="flex flex-col items-center md:items-start mb-10 md:mb-0">
            <img
              src={b4}
              alt=""
              className="w-full max-w-[350px] h-[200px] object-cover mb-[-60px] md:mb-[-100px]"
            />

            <img
              src={re12}
              alt=""
              className="mt-16 md:ml-20 w-[150px] md:w-[180px]"
            />

            <p className="text-center md:ml-[60px] mt-4 text-sm md:text-base">
              Директор ООО «Руф Профи» <br /> Бобров Владислав Викторович
            </p>

            <img
              src={imzo}
              alt=""
              className="mt-10 h-[200px] w-[200px] md:h-[250px] md:w-[250px]"
            />
          </div>

          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center md:text-left">
              Обращение Генерального директора
            </h2>

            <div className="space-y-6 text-sm md:text-base leading-relaxed">
              <p>
                Руф Профи — стремительно развивающаяся компания, которая ставит
                перед собой амбициозные цели.
              </p>
              <p>
                Сегодня наша задача – стать лидером и надежным партнером по
                реализации работ нефтегазового и электроэнергетического
                комплекса, промышленного и гражданского строительства не только
                на территории Самарской области, но и России в целом.
              </p>
              <p>
                В текущих условиях нестабильности рынка и высокой конкуренции
                основным преимуществом становится доверие заказчиков, которое
                достигается слаженной работой коллектива Руф Профи —
                профессионалов, имеющих многолетний опыт в реализации
                строительных объектов.
              </p>
              <p>
                В целях поддержания высокого профессионализма персонала Руф
                Профи реализует программы по обучению и повышению квалификации
                персонала, уделяет особое внимание безопасности сотрудников при
                выполнении строительных работ, популяризируя правила охраны
                труда и промышленной безопасности.
              </p>
              <p>
                Помимо слаженного коллектива Руф Профи располагает современным
                парком строительной автотехники, использует высокотехнологичные
                и самые современные инженерные решения, позволяющие реализовать
                самые технологически сложные объекты заказчиков качественно и в
                срок.
              </p>
              <p>
                Руф Профи имеет все лицензии и разрешения, необходимые для
                выполнения строительно-монтажных работ: является членом
                Ассоциации «СРО «СредВолгСтрой», имеет аттестованные технологии
                сварки НАКС, лицензию МЧС и ФСБ, сертификат соответствия ISO
                9001:2015.
              </p>
              <p>
                Мы гордимся доверием наших заказчиков, дорожим своим именем и
                гарантируем высокое качество.
              </p>
              <p className="font-medium">
                С уважением,
                <br />
                директор ООО «Руф Профи»
                <br />
                В.В. Бобров
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="md:flex flex-wrap gap-[40px] justify-center md:pl-0 pl-[45px]">
        <div>
          <img src={img3} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img31} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img32} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img33} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img34} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img35} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img36} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
        <div>
          <img src={img37} className="w-[300px] h-[300px]" alt="" />
          <p className="text-center">
            Бобров <br /> Владислав Викторович
          </p>
          <br />
          <p className="text-center">
            Стаж работы на инженерно-технических <br /> и руководящих должностях
            более 20 лет
          </p>
        </div>
      </section>

      <section className="mt-[100px] px-4 md:pl-[100px] space-y-10">
        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-[50px]">
          <img src={year1} alt="" className="w-full md:w-auto" />
          <p className="text-sm md:text-base leading-relaxed">
            Год основания компании Руф Профи, основным видом деятельности
            которой было выполнение комплекса работ по ремонту котельного
            оборудования.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-[50px]">
          <img src={year2} alt="" className="w-full md:w-auto" />
          <p className="text-sm md:text-base leading-relaxed">
            Год основания компании Руф Профи, основным видом деятельности
            которой было выполнение комплекса работ по ремонту котельного
            оборудования.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-[50px]">
          <img src={year3} alt="" className="w-full md:w-auto" />
          <p className="text-sm md:text-base leading-relaxed">
            Компания Руф Профи включена в реестр ПКО ПАО «Транснефть», дающий
            право выполнять работы по строительству зданий и сооружений,
            объектов электроснабжения и электрохимзащиты, объектов
            теплотехнического комплекса и объектов линейной части Обществ
            системы ПАО «Транснефть» в качестве генерального подрядчика.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-[50px]">
          <img src={year3} alt="" className="w-full md:w-auto" />
          <p className="text-sm md:text-base leading-relaxed">
            Компания Руф Профи включена в реестр ПКО ПАО «Транснефть», дающий
            право выполнять работы по строительству зданий и сооружений,
            объектов электроснабжения и электрохимзащиты, объектов
            теплотехнического комплекса и объектов линейной части Обществ
            системы ПАО «Транснефть» в качестве генерального подрядчика.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-[50px]">
          <img src={year3} alt="" className="w-full md:w-auto" />
          <p className="text-sm md:text-base leading-relaxed">
            Компания Руф Профи включена в реестр ПКО ПАО «Транснефть», дающий
            право выполнять работы по строительству зданий и сооружений,
            объектов электроснабжения и электрохимзащиты, объектов
            теплотехнического комплекса и объектов линейной части Обществ
            системы ПАО «Транснефть» в качестве генерального подрядчика.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-[50px]">
          <img src={year3} alt="" className="w-full md:w-auto" />
          <p className="text-sm md:text-base leading-relaxed">
            Компания Руф Профи включена в реестр ПКО ПАО «Транснефть», дающий
            право выполнять работы по строительству зданий и сооружений,
            объектов электроснабжения и электрохимзащиты, объектов
            теплотехнического комплекса и объектов линейной части Обществ
            системы ПАО «Транснефть» в качестве генерального подрядчика.
          </p>
        </div>
      </section>

      <section>
        <p className='mt-[100px] md:text-4xl md:ml-[150px] font-bold text-2xl md:text-start text-center'>
          В рамках социальной политики Руф Профи реализует <br /> программы по обучению
          и повышению квалификации <br /> персонала, а также программу для молодых
          специалистов <br /> «Возможности» - прохождение производственной практики с <br />
          возможностью дальнейшего трудоустройства.
        </p>
      </section>
    </>
  );
}

export default About
    
  