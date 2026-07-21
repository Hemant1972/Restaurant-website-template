import {
  FaPhoneAlt,
  FaEnvelope,
//   FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

function Contact() {

  const { business } = restaurantData;

  return (

    <section
      id="contact"
      className="bg-[#fffaf5] py-24"
    >

      <Container>

        <SectionTitle
          subtitle="Contact"
          title="Visit Our Restaurant"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2">

          {/* Left */}

          <div className="space-y-6">

            <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow">

              <FaPhoneAlt className="text-red-600 text-2xl" />

              <div>

                <h3 className="font-bold">
                  Phone
                </h3>

                <a href={`tel:${business.phone}`}>
                  {business.phone}
                </a>

              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow">

              <FaWhatsapp className="text-green-600 text-2xl" />

              <div>

                <h3 className="font-bold">
                  WhatsApp
                </h3>

                <a
                  href={`https://wa.me/${business.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>

              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow">

              <FaEnvelope className="text-red-500 text-2xl" />

              <div>

                <h3 className="font-bold">
                  Email
                </h3>

                <a href={`mailto:${business.email}`}>
                  {business.email}
                </a>

              </div>

            </div>

            <div className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow">

              <FaClock className="text-orange-500 text-2xl" />

              <div>

                <h3 className="font-bold">
                  Opening Hours
                </h3>

                <p>{business.openingHours}</p>

              </div>

            </div>

            <Button
              href={`https://wa.me/${business.whatsapp}`}
            >
              Book via WhatsApp
            </Button>

          </div>

          {/* Right */}

          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Mathura&output=embed"
            className="h-[500px] w-full rounded-3xl border-0 shadow-xl"
            loading="lazy"
          />

        </div>

      </Container>

    </section>

  );

}

export default Contact;