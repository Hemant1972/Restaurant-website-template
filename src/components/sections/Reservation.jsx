import { useRef } from "react";
import emailjs from "@emailjs/browser";

import restaurantData from "../../data/restaurantData";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

function Reservation() {

  const form = useRef();

  const { reservation } = restaurantData;

  const handleSubmit = (e) => {

    e.preventDefault();

    // emailjs
    //   .sendForm(
    //     "YOUR_SERVICE_ID",
    //     "YOUR_TEMPLATE_ID",
    //     form.current,
    //     "YOUR_PUBLIC_KEY"
    //   )

    emailjs.sendForm(
  "service_e00nh0u",
  "template_2jcpcua",
  form.current,
  "LhK8R9FbRRbfEQ2CA"
)

      .then(() => {

        alert("Table Reserved Successfully!");

        e.target.reset();

      })
      .catch(() => {

        alert("Something went wrong.");

      });

  };

  return (

    <section
      id="reservation"
      className="bg-[#fff5f2] py-24"
    >

      <Container>

        <SectionTitle
          subtitle={reservation.subtitle}
          title={reservation.title}
        />

        <p className="mx-auto mt-6 max-w-2xl text-center text-slate-600">
          {reservation.description}
        </p>

        <form
          ref={form}
          onSubmit={handleSubmit}
          className="mx-auto mt-16 max-w-5xl rounded-3xl bg-white p-10 shadow-xl"
        >

          <div className="grid gap-6 md:grid-cols-2">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="rounded-xl border p-4"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="rounded-xl border p-4"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className="rounded-xl border p-4"
            />

            <input
              type="date"
              name="date"
              required
              className="rounded-xl border p-4"
            />

            <input
              type="time"
              name="time"
              required
              className="rounded-xl border p-4"
            />

            <select
              name="guests"
              required
              className="rounded-xl border p-4"
            >
              <option value="">Guests</option>
              <option>1 Person</option>
              <option>2 People</option>
              <option>3 People</option>
              <option>4 People</option>
              <option>5+ People</option>
            </select>

          </div>

          <textarea
            rows="5"
            name="message"
            placeholder="Special Request (Optional)"
            className="mt-6 w-full rounded-xl border p-4"
          />

          <Button
            type="submit"
            className="mt-8 w-full"
          >
            Reserve Table
          </Button>

        </form>

      </Container>

    </section>

  );

}

export default Reservation;