import React from "react";
import Image from "next/image";
import logo from '../assets/Logo.png'
import Link from "next/link";
const Header = () => {
  return (
    <header className="bg-black text-white px-6 py-3">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image
            src={logo} 
            alt="FutureTech Logo"
            className="w-8 h-8"
          />
          <span className="font-bold text-lg">FutureTech</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6">
  <Link href="/" className="text-sm hover:text-yellow-400">
    Home
  </Link>
  <Link href="/news" className="text-sm hover:text-yellow-400">
    News
  </Link>
  <Link href="/podcasts" className="text-sm hover:text-yellow-400">
    Podcasts
  </Link>
  <Link href="/about" className="text-sm hover:text-yellow-400">
    About
  </Link>
</nav>


        {/* Contact button */}
        <a
          href="#"
          className="bg-yellow-400 text-black px-4 py-2 rounded font-medium hover:bg-yellow-500 transition"
        >
          Contact Us
        </a>
      </div>
    </header>
  );
};

export default Header;
