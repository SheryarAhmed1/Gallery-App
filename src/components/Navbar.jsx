import React from 'react'
import { NavLink } from "react-router-dom";
import Login from './Login';
import Logout from './Logout';

const Navbar = () => {
    const navLinkStyles = ({ isActive }) =>
        isActive ? 'scale-105 font-bold' : 'text-white';
    return (
        <div className='bg-slate-700 flex justify-around py-3 text-white sticky z-20 top-0'>
            <NavLink
                to='/'
                className={navLinkStyles}>Home</NavLink>
            <NavLink
                to='/about'
                className={navLinkStyles}>About</NavLink>
            <NavLink
                to='/projects'
                className={navLinkStyles}>Projects</NavLink>
            <Login />
            <Logout />
        </div>
    )
}

export default Navbar


