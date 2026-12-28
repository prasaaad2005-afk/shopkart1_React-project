import oneplusImage from "../assets/oneplus.avif";
import hpVictusImage from "../assets/hp victus.avif";
import urbanMonkeyImage from "../assets/urban monkey.avif";

const productDetails = [
  {
    id: 1,
    name: "Oneplus Nord 2 5g",
    brand: "OnePlus",
    category: "Electronics",
    image: oneplusImage,
    rating: 4.8,
    reviews: 1235,
    shortDescription: "A 5G smartphone with fast performance and an immersive display.",
    price: 29999,
    originalPrice: 32000,
    discount: "12%",
    availability: "In Stock",
    description:
      "The OnePlus Nord 2 5G is a performance-focused smartphone for everyday use, " +
      "offering fast connectivity, smooth multitasking and an immersive viewing experience.",
    keyFeatures: [
      "5G Connectivity",
      "Fast Performance",
      "Immersive Display",
      "OnePlus Software Experience"
    ],
    specifications: {
      brand: "OnePlus",
      model: "Nord 2 5G",
      connectivity: "5G",
      warranty: "1 Year"
    },
    customerReviews: [
      {
        name: "Rahul",
        rating: 5,
        comment: "Smooth performance and good everyday usability."
      }
    ]
  },
  {
    id: 2,
    name: "HP-victus Model Name: HP Victus 15-fa2191TX Gaming Laptop",
    brand: "HP",
    category: "Electronics",
    image: hpVictusImage,
    rating: 4.8,
    reviews: 1235,
    shortDescription: "A gaming laptop designed for responsive play and everyday productivity.",
    price: 69000,
    originalPrice: 75000,
    discount: "8%",
    availability: "In Stock",
    description:
      "The HP Victus 15-fa2191TX gaming laptop combines capable graphics, a powerful " +
      "processor and a responsive display for gaming, entertainment and productivity.",
    keyFeatures: [
      "Gaming-Ready Graphics",
      "Responsive Display",
      "Suitable for Work and Entertainment",
      "HP Victus Design"
    ],
    specifications: {
      brand: "HP",
      model: "Victus 15-fa2191TX",
      category: "Gaming Laptop",
      warranty: "1 Year"
    },
    customerReviews: [
      {
        name: "Aarav",
        rating: 5,
        comment: "Good performance for games and daily work."
      }
    ]
  },
  {
    id: 3,
    name: "Urban Monkey Hoodie",
    brand: "Urban Monkey",
    category: "Clothes",
    image: urbanMonkeyImage,
    rating: 4.8,
    reviews: 1235,
    shortDescription: "A comfortable hoodie for everyday casual wear.",
    price: 5000,
    originalPrice: 9999,
    discount: "25%",
    availability: "In Stock",
    description:
      "The Urban Monkey Hoodie is a stylish and comfortable clothing option for casual " +
      "outings and everyday wear.",
    keyFeatures: [
      "Comfortable Fabric",
      "Casual Hooded Design",
      "Suitable for Everyday Wear"
    ],
    specifications: {
      brand: "Urban Monkey",
      category: "Clothes",
      type: "Hoodie",
      care: "As per garment label"
    },
    customerReviews: [
      {
        name: "Mira",
        rating: 5,
        comment: "Comfortable and suitable for everyday casual wear."
      }
    ]
  }
];

export default productDetails;
