import React, { use, useEffect, useState } from 'react'
import {Link} from "react-router-dom"
import axios from "axios"

import img1 from "../assets/45a5bb6d0000f27c76b7b39a816d461ddf63aa4f.png"

const Project = () => {

  let api = "http://localhost:3000/user";

  let [user, setuser] = useState([])

  async function get() {
    try {
      let { data } = await axios.get(api);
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
      <div>
        <img
          className="w-full object-cover max-h-[320px] mt-[-60px]"
          src={img1}
          alt=""
        />
      </div>

      <div className="md:ml-[30px] md:text-start text-center">
        <p className="text-4xl mb-[50px] mt-[50px]">Реализованные объекты</p>
      </div>

      <div className="flex flex-col items-center gap-6 px-4 md:flex-row md:justify-center md:gap-[50px] md:flex-wrap">
        {user.map((elem) => {
          return (
            <div
              key={elem.id}
              className="w-full max-w-[420px] bg-[#F1F3F9]"
              style={{ height: "650px", borderRadius: "12px" }}
            >
              <img
                className="w-[100%] h-auto rounded-t-[12px]"
                src={elem.img}
                alt=""
              />
              <div className="pl-[20px]">
                <p className="text-base mt-[20px] md:text-lg">{elem.name}</p>
                <p className="text-[#7A869C] mt-[20px]">Направление</p>
                <p>{elem.type}</p>
                <p className="text-[#7A869C] mt-[20px]">Срок реализации</p>
                <p>{elem.date}</p>
                <p className="text-[#7A869C] mt-[20px]">Заказчик</p>
                <p>{elem.client}</p>
                <p className="text-[#7A869C] mt-[20px]">Местоположение</p>
                <p className='mb-[20px]'>{elem.joy}</p>
                <Link to={`/info/${elem.id}`} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition cursor-pointer">
                  Info
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Project
