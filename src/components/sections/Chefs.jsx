import { FaAward } from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

function Chefs() {

  const { chefTeam } = restaurantData;

  return (

    <section
      className="bg-[#fffaf5] py-24"
    >

      <Container>

        <SectionTitle
          subtitle={chefTeam.subtitle}
          title={chefTeam.title}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {chefTeam.chefs.map((chef) => (

            <div
              key={chef.id}
              className="overflow-hidden rounded-3xl bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <img
                src={chef.image}
                alt={chef.name}
                loading="lazy"
                className="h-80 w-full object-cover transition duration-500 hover:scale-105"
              />

              <div className="p-6 text-center">

                <h3 className="text-2xl font-bold text-slate-900">

                  {chef.name}

                </h3>

                <p className="mt-3 font-semibold text-red-600">

                  {chef.speciality}

                </p>

                <div className="mt-5 flex items-center justify-center gap-2 text-amber-500">

                  <FaAward />

                  <span className="font-medium text-slate-700">

                    {chef.experience}

                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Chefs;