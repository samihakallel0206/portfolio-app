import Image from "next/image";
import Link from "next/link";
import React from "react";

const BarNav = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm text-amber-100 flex justify-between items-center px-10">
      <Image
        src="/signature.jpg"
        alt="Logo"
        width={60}
        height={60}
        className="rounded-full md:w-25"
          />
          
      <div >
        <Link className="btn btn-ghost  " href="/">
          Home
        </Link>
      
      
        <Link className="btn btn-ghost " href="/about">
          About
        </Link>
    

   
        <Link className="btn btn-ghost " href="/projects">
          Projects
        </Link>
      
     
        <Link className="btn btn-ghost " href="/skills">
          Skills
        </Link>
      
    
        <Link className="btn btn-ghost     " href="/contact">
          Contact
        </Link>
      </div>
    </div>
  );
};

export default BarNav;
