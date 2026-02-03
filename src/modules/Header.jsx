import React from 'react'
import PrmariBtn from './PrmariBtn'
import WhiteBtn from '../assets/components/WhiteBtn'

export default function () {
  return (
    <div className="bg-[url('src/assets/images/bg.png')]  h-screen px-20">

      <div className=' grid grid-cols-2 pt-16 gap-10'>
        <div className='col-span-1  flex flex-col justify-center items-start gap-14'>
          <h1 className='text-[#1E212C] font-extrabold text-6xl'>
          Enjoy studying
          with Createx Online Courses
        </h1>
       

        <div className='flex gap-6'> 
          <WhiteBtn title = "About us" />
          <PrmariBtn title="Explore courses" />
        </div>

 </div>

        <div className='col-span-1 '>
          <img src="src/assets/images/illustration.png" alt="" />
        </div>

        

      </div>
    </div>


  )
}
