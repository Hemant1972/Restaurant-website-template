import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

function Gallery() {

  const { gallery } = restaurantData;

  return (

    <section
      id="gallery"
      className="bg-white py-24"
    >

      <Container>

        <SectionTitle
          subtitle={gallery.subtitle}
          title={gallery.title}
        />

        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-4">

          {gallery.images.map((image, index) => (

            <div
              key={index}
              className="mb-6 overflow-hidden rounded-3xl"
            >

              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                loading="lazy"
                className="w-full rounded-3xl transition duration-500 hover:scale-105 hover:brightness-110"
              />

            </div>

          ))}

        </div>

      </Container>

    </section>

  );

}

export default Gallery;