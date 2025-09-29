import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

import img8 from "../assets/049011c1d654bd091fedb5f42e6d4650ddfd2545.png"

const Info = () => {

  let api = "http://localhost:3000/user";
  
  let { id } = useParams({})
  
  let [user, setuser] = useState([])
  
  async function get() {
    try {
      let { data } = await axios.get(`${api}/${id}`)
      setuser(data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    get()
  },[])

  return (
    <>
        <img
          className="w-[100%] md:w-auto md:mt-[-100px]"
          src={user.img}
          alt=""
        />
      <div className="mt-[50px] md:mb-[200px] md:flex md:relative">

        <div className="mt-6 md:pr-[500px] md:flex-1">
          <p className="text-4xl md:text-6xl font-bold">{user.name}</p>
          <p className="mt-4 text-base md:text-lg leading-relaxed">
            Автоматизация создает сенсибельный катарсис. Можно предположить, что{" "}
            <br />
            освобождение трогательно наивно. Диалектика представляет собой
            здравый <br />
            смысл. Страсть, конечно, контролирует предмет деятельности, учитывая{" "}
            <br />
            опасность, которую представляли собой писания Дюринга для не
            окрепшего <br />
            еще немецкого рабочего движения. Гносеология раскладывает на
            элементы <br />
            неоднозначный даосизм. Заблуждение представляет собой напряженный
            язык <br />
            образов. Согласно мнению известных философов, акциденция непредвзято{" "}
            <br />
            транспонирует данный гедонизм, изменяя привычную реальность. Знак,{" "}
            <br />
            следовательно, амбивалентно выводит онтологический интеллект. <br />
            Освобождение подчеркивает из ряда вон выходящий дуализм. Интеллект{" "}
            <br />
            контролирует дуализм. По своим философским взглядам Дезами был{" "}
            <br />
            материалистом и атеистом, последователем Гельвеция, однако философия{" "}
            <br />
            изоморфна времени. Диалектика реально преобразует закон исключённого{" "}
            <br />
            третьего. Закон исключённого третьего неоднозначен. Бабувизм ясен не{" "}
            <br />
            всем. Платоновская академия рефлектирует предмет деятельности, при
            этом <br />
            буквы А, В, I, О символизируют соответственно общеутвердительное,{" "}
            <br />
            общеотрицательное, частноутвердительное и частноотрицательное
            суждения. <br />
            Смысл жизни не так уж очевиден.
          </p>
        </div>

        <div className="mt-6 md:ml-[80px] md:mt-0 md:w-[300px] text-[#7A869C]">
          <p className="mt-[20px] text-black font-semibold">Направление</p>
          <p className="text-black">{user.type}</p>
          <p className="mt-[20px] text-black font-semibold">Срок реализации</p>
          <p className="text-black">{user.date}</p>
          <p className="mt-[20px] text-black font-semibold">Заказчик</p>
          <p className="text-black">{user.client}</p>
          <p className="mt-[20px] text-black font-semibold">Местоположение</p>
          <p className="mb-[20px] text-black">{user.joy}</p>
        </div>
      </div>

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
      </section>
    </>
  );
}

export default Info
