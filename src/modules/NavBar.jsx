import React from 'react'
import { FaRegUser } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'
import PrmariBtn from '../assets/components/PrmariBtn'


export default function NavBar() {
    return (
        <div className='px-20 py-5 flex gap-16 items-center  absolute left-0 top-0 w-full '>
            <div>
                <img src="src/assets/images/logo.png" alt="" />
            </div>

            <div className='flex justify-between w-full items-center'>
                <ul className='flex gap-10 '>
                    <li className='font-bold'><NavLink to={"/"}>Home</NavLink></li>
                    <li className='font-bold'><NavLink to={"/about"}>About</NavLink></li>
                    <li className='font-bold'><NavLink to={"/courses"}>Courses</NavLink></li>
                    <li className='font-bold'><NavLink to={"/events"}>Events</NavLink></li>
                    <li className='font-bold'><NavLink to={"/blog"}>Blog</NavLink></li>
                    <li className='font-bold'><NavLink to={"/contacts"}>Contacts</NavLink></li>
                </ul>

                <div>

                </div>
                <PrmariBtn title="Get consultation" />
                <button className='font-bold px-10 py-4  rounded flex justify-center items-center gap-2 '><FaRegUser /> Log in / Register</button>
            </div>
        </div>
    )
}
