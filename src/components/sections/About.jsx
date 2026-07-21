import {
  FaLeaf,
  FaUserTie,
  FaShippingFast,
} from "react-icons/fa";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

function About() {

  const { about } = restaurantData;

  const icons = [
    <FaLeaf />,
    <FaUserTie />,
    <FaShippingFast />,
  ];

  return (

    <section
      id="about"
      className="bg-white py-24"
    >

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Image */}

          <div>

            <img
              src={about.image}
              alt="Restaurant"
              loading="lazy"
              className="rounded-[40px] shadow-xl"
            />

          </div>

          {/* Content */}

          <div>

            <SectionTitle
              subtitle={about.subtitle}
              title={about.title}
              center={false}
            />

            <p className="mt-8 text-lg leading-8 text-slate-600">

              {about.description}

            </p>

            <div className="mt-10 space-y-5">

              {about.features.map((item, index) => (

                <Card
                  key={item.title}
                  className="flex items-start gap-5"
                >

                  <div className="rounded-2xl bg-red-100 p-4 text-2xl text-red-600">

                    {icons[index]}

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-slate-900">

                      {item.title}

                    </h3>

                    <p className="mt-2 text-slate-600">

                      {item.description}

                    </p>

                  </div>

                </Card>

              ))}

            </div>

          </div>

        </div>

      </Container>

    </section>

  );

}

export default About;