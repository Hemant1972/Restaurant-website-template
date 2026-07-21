// Change hero.jsx to Hero.jsx

import {
  FaCalendarAlt,
  FaUtensils,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Button from "../ui/Button";
import Container from "../ui/Container";

function Hero() {

  const { hero } = restaurantData;

  return (

    <section
      id="home"
      className="bg-[#fffaf5] py-20"
    >

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="rounded-full bg-red-100 px-5 py-2 font-semibold text-red-600">
              {hero.badge}
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight text-slate-900 lg:text-7xl">

              {hero.title}

              <span className="block text-red-600">
                {hero.highlight}
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">

              {hero.description}

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Button href="#reservation">

                <FaCalendarAlt className="mr-2" />

                {hero.primaryButton}

              </Button>

              <Button
                variant="secondary"
                href="#menu"
              >

                <FaUtensils className="mr-2" />

                {hero.secondaryButton}

              </Button>

            </div>

            <div className="mt-16 grid grid-cols-3 gap-8">

              {hero.stats.map((item) => (

                <div key={item.label}>

                  <h3 className="text-4xl font-black text-red-600">

                    {item.value}

                  </h3>

                  <p className="mt-2 text-slate-600">

                    {item.label}

                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <img
              src={hero.image}
              alt="Restaurant"
              className="rounded-[40px] shadow-2xl"
            />

            <div className="absolute -bottom-8 -left-8 rounded-3xl bg-white p-6 shadow-xl">

              <p className="text-4xl">
                🍕
              </p>

              <h4 className="mt-3 text-xl font-bold">

                100+ Dishes

              </h4>

              <p className="text-slate-500">

                Freshly Prepared

              </p>

            </div>

            <div className="absolute -right-6 top-10 rounded-3xl bg-red-600 p-6 text-white shadow-xl">

              <p className="text-4xl">
                ⭐
              </p>

              <h4 className="mt-3 text-2xl font-bold">

                4.9/5

              </h4>

              <p>

                Customer Rating

              </p>

            </div>

          </div>

        </div>

      </Container>

    </section>

  );

}

export default Hero;