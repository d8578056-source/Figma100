import React, { useEffect, useState } from "react"
export default function App() {

  const [users, setUsers] = useState([
    {
      name: "Jerome Bell",
      disc: "The Ultimate Google Ads Training Course",
      sale: 100,
      category: "Marketing",
      image: "src/assets/images/b.png"
    },
    {
      name: "Marvin McKinney",
      disc: "Prduct Management Fundamentals",
      sale: 480,
      category: "Management",
      image: "src/assets/images/image.png"
    },
    {
      name: "Leslie Alexander Li",
      disc: "HR  Management and Analytics",
      sale: 200,
      category: "HR & Recruting",
      image: "src/assets/images/a.png"
    },
    {
      name: "Kristin Watson",
      disc: "Brand Management & PR  Communications",
      sale: 530,
      category: "Marketing",
      image: "src/assets/images/e.png"
    },
    {
      name: "Dianne Russell",
      disc: "Business Development Management",
      sale: 400,
      category: "Management",
      image: "src/assets/images/d.png"
    },
    {
      name: "Guy Hawkins",
      disc: "Graphic Design Basic",
      sale: 500,
      category: "Design",
      image: "src/assets/images/f.png"
    },


  ])

  return (
    <div className='p-10 grid grid-cols-2 gap-5 '>
      {
        users.map((item, index) => (
          <div key={index} className='col-span-1 border flex '>
            <div>
              <img src={item.image} alt="" />
            </div>
            <div className='p-2 flex flex-col gap-4 '>
              <p className="bg-green-500 text-white rounded-lg py-2 px-2 w-[140px]">{item.category}</p>
              <p>{item.disc}</p>
              <p><span className=' text-red-600 font-bold '>{item.sale}$ </span> |by {item.name} </p>
            </div>
          </div>
        ))
      }

    </div>
  )
}
