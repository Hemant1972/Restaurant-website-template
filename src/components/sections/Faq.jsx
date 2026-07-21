import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import restaurantData from "../../data/restaurantData";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

function Faq() {

  const { faq } = restaurantData;

  const [active, setActive] = useState(null);

  return (

    <section
      className="bg-white py-24"
    >

      <Container>

        <SectionTitle
          subtitle={faq.subtitle}
          title={faq.title}
        />

        <div className="mx-auto mt-16 max-w-4xl space-y-5">

          {faq.questions.map((item, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow"
            >

              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="flex w-full items-center justify-between p-6 text-left"
              >

                <span className="text-lg font-semibold text-slate-900">

                  {item.question}

                </span>

                {active === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}

              </button>

              {active === index && (

                <div className="border-t px-6 py-5 text-slate-600">

                  {item.answer}

                </div>

              )}

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Faq;