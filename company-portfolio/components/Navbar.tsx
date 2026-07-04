"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header
      className="fixed top-0 left-0 z-50 w-full"
      style={{
        background: "rgba(10, 10, 10, 0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(132, 204, 22, 0.25)",
      }}
    >
      <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between px-12">

        {/* Logo Icon */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/LOGO-ONOMAX.svg"
            alt="ONOMEX"
            width={48}
            height={48}
            priority
          />
        </Link>

        {/* Navigation — centered */}
        <nav className="hidden md:flex items-center gap-12">
          <Link
            href="/"
            className="text-[11px] font-semibold uppercase tracking-[3px] text-white/90 transition-colors duration-200 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-[11px] font-semibold uppercase tracking-[3px] text-white/90 transition-colors duration-200 hover:text-white"
          >
            About
          </Link>
          <Link
            href="/services"
            className="text-[11px] font-semibold uppercase tracking-[3px] text-white/90 transition-colors duration-200 hover:text-white"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="text-[11px] font-semibold uppercase tracking-[3px] text-white/90 transition-colors duration-200 hover:text-white"
          >
            Contact
          </Link>
        </nav>

        {/* Social Icons */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="#" aria-label="X" className="opacity-80 hover:opacity-100 transition-opacity duration-200">
            <Image
              src="/x-logo.svg"
              alt="X"
              width={26}
              height={26}
            />
          </Link>
          <Link href="#" aria-label="Instagram" className="opacity-80 hover:opacity-100 transition-opacity duration-200">
            <Image
              src="/instagram-logo.svg"
              alt="Instagram"
              width={26}
              height={26}
            />
          </Link>
          <Link href="#" aria-label="Discord" className="opacity-80 hover:opacity-100 transition-opacity duration-200">
            <Image
              src="/discord-logo-white.svg"
              alt="Discord"
              width={28}
              height={28}
            />
          </Link>
        </div>

      </div>
    </header>
  );
}