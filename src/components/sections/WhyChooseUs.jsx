import {
  FaUserTie,
  FaLeaf,
  FaTruck,
  FaShieldAlt,
  FaStar,
  FaHeart,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

function WhyChooseUs() {
  const { whyChooseUs } = restaurantData;

  const icons = {
    chef: <FaUserTie />,
    leaf: <FaLeaf />,
    truck: <FaTruck />,
    shield: <FaShieldAlt />,
    star: <FaStar />,
    heart: <FaHeart />,
  };

  return (
    <section
      className="bg-white py-24"
    >
      <Container>

        <SectionTitle
          subtitle={whyChooseUs.subtitle}
          title={whyChooseUs.title}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {whyChooseUs.features.map((feature) => (

            <Card
              key={feature.id}
              className="text-center transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-3xl text-red-600">

                {icons[feature.icon]}

              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">

                {feature.title}

              </h3>

              <p className="mt-4 leading-7 text-slate-600">

                {feature.description}

              </p>

            </Card>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default WhyChooseUs;