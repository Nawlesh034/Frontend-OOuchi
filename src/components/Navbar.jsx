import React from "react";
import Logo from "../assets/Images/logo.svg";
import { LuMenu } from "react-icons/lu";
import { Link, Element } from "react-scroll";

const navLinks = [
  { label: "Services", id: "services" },
  { label: "Our Work", id: "work" },
  { label: "About Us", id: "about" },
  { label: "Insights", id: "insights" },
  { label: "Contact", id: "contact" },
];
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
function Navbar() {
  return (
    <div className="sticky top-0 z-[999] bg-zinc-900/40 backdrop-blur-md py-4 sm:py-5">
      <div className="container w-full font-NueueMontreal flex items-center justify-between">
        <div className="logo">
          <img src={Logo} className="w-12" alt="ochi logo" />
        </div>

        <div className="links items-center gap-10 hidden md:flex">
          {navLinks.map((item, index) => (
            <Link 
              key={item.id}
              smooth={true} duration={1000}
              to={`${item.id}`}  
                    // 👈 use href with hash
              className={`text-md font-light capitalize whitespace-nowrap cursor-pointer ${
                index === 4 ? "ml-[10vw]" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <LuMenu className="md:hidden block text-3xl" />
      </div>
    </div>
  );
}

export default Navbar;
