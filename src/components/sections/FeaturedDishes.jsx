import {
  FaStar,
  FaWhatsapp,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

function FeaturedDishes() {

  const { featuredDishes, business } = restaurantData;

  return (

    <section
      id="menu"
      className="bg-[#fffaf5] py-24"
    >

      <Container>

        <SectionTitle
          subtitle={featuredDishes.subtitle}
          title={featuredDishes.title}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {featuredDishes.dishes.map((dish) => (

            <div
              key={dish.id}
              className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative">

                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">

                  {dish.badge}

                </span>

              </div>

              <div className="p-6">

                <div className="flex items-center justify-between">

                  <h3 className="text-2xl font-bold text-slate-900">
                    {dish.name}
                  </h3>

                  <span className="text-2xl font-bold text-red-600">
                    {dish.price}
                  </span>

                </div>

                <div className="mt-4 flex items-center gap-2">

                  <FaStar className="text-yellow-400" />

                  <span className="font-semibold">
                    {dish.rating}
                  </span>

                </div>

                <Button
                  href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                    `Hi, I want to order ${dish.name}.`
                  )}`}
                  className="mt-6 w-full"
                >
                  <FaWhatsapp className="mr-2" />

                  Order on WhatsApp

                </Button>

              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default FeaturedDishes;