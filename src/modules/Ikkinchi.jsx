import React from 'react'
import PrmariBtn from '../assets/components/PrmariBtn'
import { IoMdCheckmarkCircleOutline } from 'react-icons/io'

export default function () {
    return (
        <div className='h-screen px-20 m-20 justify-between flex gap-16 '>
            <div className='flex flex-col'> <img src="src/assets/images/img1.png" alt="" /></div>
            <div className='flex flex-col gap-4'>
                <h3 className='text-3xl font-semibold '>Who we are</h3>
                <h2 className='text-6xl font-bold justify-between flex '> Why Createx?</h2>
                <div className=''>
                    <h3 className='flex gap-2 ' > <IoMdCheckmarkCircleOutline className=' text-[#FF3F3A] mt-1' /> A fermentum in morbi pretium aliquam adipiscing donec tempus.</h3>
                    <h3 className='flex gap-2 ' > <IoMdCheckmarkCircleOutline className=' text-[#FF3F3A] mt-1' />Vulputate placerat amet pulvinar lorem nisl.</h3>
                    <h3 className='flex gap-2 ' > <IoMdCheckmarkCircleOutline className=' text-[#FF3F3A] mt-1' /> Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.</h3>
                    <h3 className='flex gap-2 ' > <IoMdCheckmarkCircleOutline className=' text-[#FF3F3A] mt-1' /> Etiam duis lobortis in fames ultrices commodo nibh.</h3>
                    <h3 className='flex gap-2 ' > <IoMdCheckmarkCircleOutline className=' text-[#FF3F3A] mt-1' /> Tincidunt sagittis neque sem ac eget.</h3>
                    <h3 className='flex gap-2 ' > <IoMdCheckmarkCircleOutline className=' text-[#FF3F3A] mt-1' /> Ultricies amet justo et eget quisque purus vulputate dapibus tortor.</h3>

                </div>
                <div>
                    <PrmariBtn title="More about us" />
                </div>
            </div>

        </div>


    )
}