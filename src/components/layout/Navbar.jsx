import { useState } from "react";
import {
  HiMenu,
  HiX,
} from "react-icons/hi";

import {
  FaWhatsapp,
  FaCalendarAlt,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Button from "../ui/Button";
import Container from "../ui/Container";

function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  const { business, menu } = restaurantData;

  return (

    <header className="sticky top-0 z-50 border-b border-red-100 bg-white/95 backdrop-blur-md">

      <Container>

        <div className="flex h-20 items-center justify-between">

          {/* Logo */}

          <a
            href="#home"
            className="flex items-center gap-3"
          >

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-3xl">

              🍽️

            </div>

            <div>

              <h1 className="text-xl font-bold text-slate-900">
                {business.name}
              </h1>

              <p className="text-xs uppercase tracking-[3px] text-amber-600">
                {business.tagline}
              </p>

            </div>

          </a>

          {/* Desktop Menu */}

          <nav className="hidden items-center gap-8 lg:flex">

            {menu.map((item) => (

              <a
                key={item.label}
                href={item.href}
                className="font-medium text-slate-700 transition hover:text-red-600"
              >
                {item.label}
              </a>

            ))}

          </nav>

          {/* Desktop Buttons */}

          <div className="hidden items-center gap-3 lg:flex">

            <Button
              variant="secondary"
              href={`https://wa.me/${business.whatsapp}`}
            >

              <FaWhatsapp className="mr-2" />

              WhatsApp

            </Button>

            <Button href="#reservation">

              <FaCalendarAlt className="mr-2" />

              Reserve Table

            </Button>

          </div>

          {/* Mobile */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl lg:hidden"
          >

            {isOpen ? <HiX /> : <HiMenu />}

          </button>

        </div>

        {/* Mobile Menu */}

        {isOpen && (

          <div className="border-t border-red-100 py-6 lg:hidden">

            <div className="flex flex-col gap-5">

              {menu.map((item) => (

                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="font-medium text-slate-700"
                >
                  {item.label}
                </a>

              ))}

              <Button
                href={`https://wa.me/${business.whatsapp}`}
                className="w-full"
              >

                <FaWhatsapp className="mr-2" />

                WhatsApp

              </Button>

              <Button
                href="#reservation"
                className="w-full"
              >

                <FaCalendarAlt className="mr-2" />

                Reserve Table

              </Button>

            </div>

          </div>

        )}

      </Container>

    </header>

  );

}

export default Navbar;