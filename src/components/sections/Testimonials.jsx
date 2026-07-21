import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

import restaurantData from "../../data/restaurantData";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

function Testimonials() {

  const { testimonials } = restaurantData;

  return (

    <section
      className="bg-[#fffaf5] py-24"
    >

      <Container>

        <SectionTitle
          subtitle={testimonials.subtitle}
          title={testimonials.title}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {testimonials.reviews.map((review) => (

            <div
              key={review.id}
              className="rounded-3xl bg-white p-8 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <img
                src={review.image}
                alt={review.name}
                loading="lazy"
                className="mx-auto h-24 w-24 rounded-full object-cover"
              />

              <h3 className="mt-5 text-center text-xl font-bold text-slate-900">
                {review.name}
              </h3>

              <div className="mt-2 flex items-center justify-center gap-2 text-slate-500">
                <FaMapMarkerAlt />
                <span>{review.city}</span>
              </div>

              <div className="mt-4 flex justify-center gap-1">
                {[...Array(review.rating)].map((_, index) => (
                  <FaStar
                    key={index}
                    className="text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-5 text-center italic leading-7 text-slate-600">
                "{review.review}"
              </p>

              <div className="mt-6 rounded-xl bg-red-50 p-3 text-center">
                <p className="text-sm text-slate-500">
                  Favourite Dish
                </p>

                <p className="font-semibold text-red-600">
                  {review.favourite}
                </p>
              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Testimonials;