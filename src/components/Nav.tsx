import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import SpaceIcon from "../assets/image/space.png";
import HomeIcon from "../assets/image/home.png";
import ProjectIcon from "../assets/image/category.png";
import SkillIcon from "../assets/image/contact.png";
const Nav = () => {
    const links = [
        { url: '/', name: 'Home', img: HomeIcon },
        { url: '/projects', name: 'Projects', img: ProjectIcon },
        { url: '/skill', name: 'Skill', img: SkillIcon },
    ]
    return (
        <>
            <nav className="nav">
                <div className="container">
                    <div className="nav_box">
                        <Link to='/' className='nav_logo'><img className='nav_logo_img' src={SpaceIcon} alt="" /> Bilol</Link>
                        <ul className="nav_list">
                            {links.map((link, i) => (
                                <li key={i}>
                                    <NavLink className='nav_link' to={link.url}> {link.name} </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
            <ul className="nav_mobile">
                {links.map((link, i) => (
                    <li key={i}>
                        <NavLink className='nav_mobile_link' to={link.url}>
                            <img src={link.img} alt="" />
                            <span>{link.name}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>

        </>
    )
}

export default Nav