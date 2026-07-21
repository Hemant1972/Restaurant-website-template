// Change menu.jsx to Menu.jsx 

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

function Menu() {

  const { menuSection } = restaurantData;

  return (

    <section
      className="bg-white py-24"  
    >

      <Container>

        <SectionTitle
          subtitle={menuSection.subtitle}
          title={menuSection.title}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {menuSection.categories.map((category) => (

            <div
              key={category.title}
              className="rounded-3xl border border-red-100 bg-[#fffaf5] p-8 shadow-lg"
            >

              <h3 className="mb-8 text-3xl font-bold text-red-600">

                {category.title}

              </h3>

              <div className="space-y-5">

                {category.items.map((item) => (

                  <div
                    key={item.name}
                    className="flex items-center justify-between border-b border-dashed border-slate-300 pb-4"
                  >

                    <h4 className="text-lg font-semibold text-slate-800">

                      {item.name}

                    </h4>

                    <span className="font-bold text-red-600">

                      {item.price}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Menu;