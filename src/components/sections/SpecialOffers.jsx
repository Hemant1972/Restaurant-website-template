import { FaTag, FaWhatsapp } from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

function SpecialOffers() {

  const { specialOffers, business } = restaurantData;

  return (

    <section
      id="offers"
      className="bg-[#fff5f5] py-24"
    >

      <Container>

        <SectionTitle
          subtitle={specialOffers.subtitle}
          title={specialOffers.title}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {specialOffers.offers.map((offer) => (

            <div
              key={offer.id}
              className="overflow-hidden rounded-3xl bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative">

                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />

                <span className="absolute left-5 top-5 rounded-full bg-red-600 px-5 py-2 font-bold text-white">

                  {offer.discount}

                </span>

              </div>

              <div className="p-8">

                <div className="flex items-center gap-2">

                  <FaTag className="text-red-600" />

                  <h3 className="text-2xl font-bold text-slate-900">

                    {offer.title}

                  </h3>

                </div>

                <p className="mt-5 leading-7 text-slate-600">

                  {offer.description}

                </p>

                <Button
                  href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                    offer.whatsapp
                  )}`}
                  className="mt-8 w-full"
                >

                  <FaWhatsapp className="mr-2" />

                  Claim Offer

                </Button>

              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default SpecialOffers;