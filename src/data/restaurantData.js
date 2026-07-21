

import heroImage from "../assets/images/hero/hero.jpg";
import aboutImage from "../assets/images/about/about.png";
import pizza from "../assets/images/menu/pizza.jpg";
import burger from "../assets/images/menu/burger.jpg";
import pasta from "../assets/images/menu/pasta.jpg";
import biryani from "../assets/images/menu/biryani.jpg";
import paneer from "../assets/images/menu/paneer.jpg";
import dessert from "../assets/images/menu/dessert.jpg";

import offer1 from "../assets/images/offers/offer1.jpg";
import offer2 from "../assets/images/offers/offer2.jpg";
import offer3 from "../assets/images/offers/offer3.jpg";

import chef1 from "../assets/images/chefs/chef1.jpg";
import chef2 from "../assets/images/chefs/chef2.jpg";
import chef3 from "../assets/images/chefs/chef3.jpg";
import chef4 from "../assets/images/chefs/chef4.jpg";

import gallery1 from "../assets/images/gallery/gallery1.jpg";
import gallery2 from "../assets/images/gallery/gallery2.jpg";
import gallery3 from "../assets/images/gallery/gallery3.jpg";
import gallery4 from "../assets/images/gallery/gallery4.jpg";
import gallery5 from "../assets/images/gallery/gallery5.jpg";
import gallery6 from "../assets/images/gallery/gallery6.jpg";
import gallery7 from "../assets/images/gallery/gallery7.jpg";
import gallery8 from "../assets/images/gallery/gallery8.jpg";

import customer1 from "../assets/images/testimonials/customer1.jpg";
import customer2 from "../assets/images/testimonials/customer2.jpg";
import customer3 from "../assets/images/testimonials/customer3.jpg";
import customer4 from "../assets/images/testimonials/customer4.jpg";

const restaurantData = {
//   business: {
//     name: "Royal Spice Restaurant",
//     tagline: "Delicious Food, Memorable Moments",
//     phone: "+91 9876543210",
//     whatsapp: "919876543210",
//     email: "info@royalspice.com",
//     address: "Mathura, Uttar Pradesh",
//   },

business: {
  name: "Royal Spice Restaurant",

  phone: "6397688861",

  whatsapp: "916397688861",

  email: "info@royalspice.com",

  address: "Mathura, Uttar Pradesh",

  facebook:
    "https://www.facebook.com/yourrestaurant",

  instagram:
    "https://www.instagram.com/yourrestaurant",

  openingHours: "Mon - Sun : 11:00 AM - 11:00 PM",

  mapLink:
    "https://maps.google.com/?q=Mathura",
},

  menu: [
    {
      label: "Home",
      href: "#home",
    },
    {
      label: "About",
      href: "#about",
    },
    {
      label: "Menu",
      href: "#menu",
    },
    {
      label: "Offers",
      href: "#offers",
    },
    {
      label: "Gallery",
      href: "#gallery",
    },
    {
      label: "Reservation",
      href: "#reservation",
    },
    {
      label: "Contact",
      href: "#contact",
    },
  ],



hero: {
  badge: "Premium Family Restaurant",

  title: "Taste the Best Food in Town",

  highlight: "Fresh & Delicious",

  description:
    "Experience authentic flavors, premium ingredients, and unforgettable dining with our chefs.",

  image: heroImage,

  primaryButton: "Reserve a Table",

  secondaryButton: "View Menu",

  stats: [
    {
      value: "10+",
      label: "Years Experience",
    },
    {
      value: "20K+",
      label: "Happy Customers",
    },
    {
      value: "100+",
      label: "Signature Dishes",
    },
  ],
},

about: {
  subtitle: "About Us",

  title: "Serving Delicious Food Since 2014",

  description:
    "Royal Spice Restaurant has been serving authentic Indian, Chinese, and Continental cuisine with fresh ingredients and exceptional hospitality. Our experienced chefs prepare every dish with passion and perfection.",

  image: aboutImage,

  features: [
    {
      title: "Fresh Ingredients",
      description: "We use only fresh vegetables, premium spices and quality ingredients."
    },

    {
      title: "Expert Chefs",
      description: "Our professional chefs have years of experience in fine dining."
    },

    {
      title: "Fast Service",
      description: "Quick table service and online order support for every customer."
    },
  ],
},

featuredDishes: {
  subtitle: "Chef's Specials",

  title: "Our Signature Dishes",

  dishes: [
    {
      id: 1,
      image: pizza,
      name: "Cheese Burst Pizza",
      price: "₹349",
      rating: "4.9",
      badge: "Best Seller"
    },

    {
      id: 2,
      image: burger,
      name: "Classic Burger",
      price: "₹249",
      rating: "4.8",
      badge: "Popular"
    },

    {
      id: 3,
      image: pasta,
      name: "Creamy White Pasta",
      price: "₹299",
      rating: "4.9",
      badge: "Chef's Choice"
    },

    {
      id: 4,
      image: biryani,
      name: "Special Veg Biryani",
      price: "₹279",
      rating: "4.9",
      badge: "Hot"
    },

    {
      id: 5,
      image: paneer,
      name: "Paneer Butter Masala",
      price: "₹329",
      rating: "5.0",
      badge: "Recommended"
    },

    {
      id: 6,
      image: dessert,
      name: "Chocolate Brownie",
      price: "₹199",
      rating: "4.8",
      badge: "Sweet"
    },
  ],
},

menuSection: {
  subtitle: "Food Menu",

  title: "Explore Our Delicious Menu",

  categories: [

    {
      title: "🍕 Pizza",

      items: [
        {
          name: "Margherita Pizza",
          price: "₹249",
        },

        {
          name: "Farmhouse Pizza",
          price: "₹329",
        },

        {
          name: "Cheese Burst Pizza",
          price: "₹349",
        },

        {
          name: "Veg Supreme Pizza",
          price: "₹399",
        },
      ],
    },

    {
      title: "🍔 Burgers",

      items: [
        {
          name: "Classic Veg Burger",
          price: "₹149",
        },

        {
          name: "Cheese Burger",
          price: "₹199",
        },

        {
          name: "Double Patty Burger",
          price: "₹249",
        },

        {
          name: "Mexican Burger",
          price: "₹279",
        },
      ],
    },

    {
      title: "🥘 Main Course",

      items: [
        {
          name: "Paneer Butter Masala",
          price: "₹329",
        },

        {
          name: "Veg Biryani",
          price: "₹279",
        },

        {
          name: "Dal Makhani",
          price: "₹249",
        },

        {
          name: "Butter Naan",
          price: "₹49",
        },
      ],
    },

    {
      title: "🥤 Beverages",

      items: [
        {
          name: "Cold Coffee",
          price: "₹149",
        },

        {
          name: "Fresh Lime Soda",
          price: "₹99",
        },

        {
          name: "Chocolate Shake",
          price: "₹199",
        },

        {
          name: "Mojito",
          price: "₹179",
        },
      ],
    },

    {
      title: "🍰 Desserts",

      items: [
        {
          name: "Chocolate Brownie",
          price: "₹199",
        },

        {
          name: "Ice Cream Sundae",
          price: "₹169",
        },

        {
          name: "Gulab Jamun",
          price: "₹99",
        },

        {
          name: "Cheesecake",
          price: "₹249",
        },
      ],
    },

  ],
},

specialOffers: {
  subtitle: "Special Offers",

  title: "Today's Best Deals",

  offers: [

    {
      id: 1,
      image: offer1,
      title: "Family Combo",
      discount: "30% OFF",
      description:
        "2 Pizzas + Garlic Bread + Cold Drinks",

      whatsapp:
        "Hi, I want to order the Family Combo Offer."
    },

    {
      id: 2,
      image: offer2,
      title: "Weekend Buffet",
      discount: "₹699",

      description:
        "Unlimited Lunch Buffet Every Saturday & Sunday",

      whatsapp:
        "Hi, I want to reserve Weekend Buffet."
    },

    {
      id: 3,
      image: offer3,
      title: "Buy 1 Get 1",

      discount: "FREE",

      description:
        "Buy One Pizza and Get One Free Every Friday",

      whatsapp:
        "Hi, I want today's Buy 1 Get 1 Pizza Offer."
    },

  ],
},

whyChooseUs: {
  subtitle: "Why Choose Us",

  title: "Experience the Difference",

  features: [
    {
      id: 1,
      icon: "chef",
      title: "Expert Chefs",
      description:
        "Our experienced chefs prepare every dish with authentic flavors and premium ingredients.",
    },

    {
      id: 2,
      icon: "leaf",
      title: "Fresh Ingredients",
      description:
        "We use only farm-fresh vegetables, quality spices, and hygienic ingredients.",
    },

    {
      id: 3,
      icon: "truck",
      title: "Fast Delivery",
      description:
        "Enjoy quick doorstep delivery with hot and freshly prepared meals.",
    },

    {
      id: 4,
      icon: "shield",
      title: "100% Hygiene",
      description:
        "Our kitchen follows strict hygiene standards for safe and healthy dining.",
    },

    {
      id: 5,
      icon: "star",
      title: "Top Rated",
      description:
        "Rated highly by thousands of happy customers for taste and service.",
    },

    {
      id: 6,
      icon: "heart",
      title: "Loved by Families",
      description:
        "A perfect destination for family dinners, celebrations, and special occasions.",
    },
  ],
},

chefTeam: {
  subtitle: "Meet Our Team",

  title: "Professional Master Chefs",

  chefs: [
    {
      id: 1,
      image: chef1,
      name: "Chef Raj Malhotra",
      speciality: "Indian Cuisine",
      experience: "15+ Years Experience",
    },

    {
      id: 2,
      image: chef2,
      name: "Chef David Wilson",
      speciality: "Italian & Pizza",
      experience: "12+ Years Experience",
    },

    {
      id: 3,
      image: chef3,
      name: "Chef Aman Verma",
      speciality: "Chinese Cuisine",
      experience: "10+ Years Experience",
    },

    {
      id: 4,
      image: chef4,
      name: "Chef Sophia Brown",
      speciality: "Desserts & Bakery",
      experience: "9+ Years Experience",
    },
  ],
},

gallery: {
  subtitle: "Gallery",

  title: "A Glimpse of Our Restaurant",

  images: [
    gallery1,
    gallery2,
    gallery3,
    gallery4,
    gallery5,
    gallery6,
    gallery7,
    gallery8,
  ],
},

testimonials: {
  subtitle: "Testimonials",

  title: "What Our Customers Say",

  reviews: [
    {
      id: 1,
      image: customer1,
      name: "Rahul Sharma",
      city: "Mathura",
      favourite: "Cheese Burst Pizza",
      rating: 5,
      review:
        "One of the best restaurants in the city. Delicious food, quick service, and a wonderful family atmosphere.",
    },

    {
      id: 2,
      image: customer2,
      name: "Priya Verma",
      city: "Vrindavan",
      favourite: "Paneer Butter Masala",
      rating: 5,
      review:
        "The quality of food is outstanding. Every dish is fresh and full of authentic flavors.",
    },

    {
      id: 3,
      image: customer3,
      name: "Aman Singh",
      city: "Agra",
      favourite: "Family Combo",
      rating: 5,
      review:
        "Perfect place for family dinners. Staff is polite and the ambience is amazing.",
    },

    {
      id: 4,
      image: customer4,
      name: "Neha Gupta",
      city: "Delhi",
      favourite: "Chocolate Brownie",
      rating: 5,
      review:
        "Loved the desserts and coffee. Highly recommended for anyone visiting Mathura.",
    },
  ],
},

reservation: {
  subtitle: "Reserve Your Table",

  title: "Book a Dining Experience",

  description:
    "Reserve your table in advance for family dinners, birthday celebrations, anniversaries, or business meetings.",
},

faq: {
  subtitle: "FAQs",

  title: "Frequently Asked Questions",

  questions: [
    {
      question: "Do you offer home delivery?",
      answer:
        "Yes, we provide fast home delivery within our service areas."
    },

    {
      question: "Can I reserve a table online?",
      answer:
        "Yes, you can reserve a table using our reservation form or WhatsApp."
    },

    {
      question: "Do you host birthday parties?",
      answer:
        "Yes, we arrange birthday parties, anniversaries and corporate events."
    },

    {
      question: "Do you have vegetarian options?",
      answer:
        "Yes, we offer a wide variety of vegetarian dishes."
    },

    {
      question: "What are your opening hours?",
      answer:
        "We are open every day from 11:00 AM to 11:00 PM."
    }
  ]
},



};

export default restaurantData;