import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";

function Footer() {

  const { business, menu } = restaurantData;

  return (

    <footer className="bg-slate-900 text-white">

      <Container>

        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">

          {/* About */}

          <div>

            <h2 className="text-3xl font-bold text-red-500">

              {business.name}

            </h2>

            <p className="mt-5 leading-7 text-slate-300">

              Serving delicious food with premium quality ingredients and exceptional hospitality.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-semibold">

              Quick Links

            </h3>

            <div className="space-y-3">

              {menu.map((item) => (

                <a
                  key={item.label}
                  href={item.href}
                  className="block text-slate-300 transition hover:text-red-500"
                >

                  {item.label}

                </a>

              ))}

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-xl font-semibold">

              Contact

            </h3>

            <div className="space-y-4 text-slate-300">

              <p className="flex items-center gap-3">

                <FaPhoneAlt />

                {business.phone}

              </p>

              <p className="flex items-center gap-3">

                <FaEnvelope />

                {business.email}

              </p>

              <p className="flex items-center gap-3">

                <FaClock />

                {business.openingHours}

              </p>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="mb-6 text-xl font-semibold">

              Follow Us

            </h3>

            <div className="flex gap-4">

              {/* <a
                href="#"
                className="rounded-full bg-red-600 p-4 transition hover:scale-110"
              >
                <FaFacebookF />
              </a> */}

            <a
  href={business.facebook}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-blue-600 p-4 transition duration-300 hover:scale-110 hover:bg-blue-700"
>
  <FaFacebookF />
</a>
             <a
  href={business.instagram}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-pink-600 p-4 transition duration-300 hover:scale-110 hover:bg-pink-700"
>
  <FaInstagram />
</a>

              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-green-600 p-4 transition hover:scale-110"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-700 py-6 text-center text-slate-400">

          © {new Date().getFullYear()} {business.name}. All Rights Reserved.

          <br />

          Designed & Developed by <span className="font-semibold text-white">Hemant Singh</span>

        </div>

      </Container>

    </footer>

  );

}

export default Footer;