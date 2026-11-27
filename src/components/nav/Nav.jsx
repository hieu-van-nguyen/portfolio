import React, { useState } from "react";
import "./nav.css";
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
} from "react-icons/ai";
import { BiBook, BiMessageSquareDetail } from "react-icons/bi";
import { BsPencilSquare } from "react-icons/bs";

// In page order. `label` is what screen readers announce and the hover tooltip.
const links = [
  { href: "#", label: "Home", icon: <AiOutlineHome /> },
  { href: "#about", label: "About", icon: <AiOutlineUser /> },
  { href: "#experience", label: "Experience", icon: <BiBook /> },
  { href: "#portfolio", label: "Portfolio", icon: <AiOutlineFundProjectionScreen /> },
  { href: "#blog", label: "Blog", icon: <BsPencilSquare /> },
  { href: "#contact", label: "Contact", icon: <BiMessageSquareDetail /> },
];

const Nav = () => {
  const [activeNav, setActiveNav] = useState("#");

  return (
    <nav aria-label="Sections">
      {links.map(({ href, label, icon }) => (
        <a
          key={href}
          href={href}
          className={activeNav === href ? "active" : ""}
          aria-current={activeNav === href ? "location" : undefined}
          aria-label={label}
          title={label}
          onClick={() => setActiveNav(href)}
        >
          {icon}
        </a>
      ))}
    </nav>
  );
};

export default Nav;
