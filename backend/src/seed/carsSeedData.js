const carSeedData = [
  {
    brand: "Toyota",
    model: "Corolla",
    variant: "X",
    manufacturingYear: 2022,

    price: 2850000,
    isNegotiable: true,

    specifications: {
      fuelType: "Petrol",
      transmission: "Automatic",
      engineCapacity: 1500,
      mileage: 18000,
      bodyType: "Sedan",
      driveType: "FWD",
      seatingCapacity: 5,
      exteriorColor: "White",
    },

    condition: "Used",

    location: {
      city: "Dhaka",
      address: "Uttara, Dhaka",
    },

    description:
      "Well-maintained Toyota Corolla X with excellent condition and comfortable interior.",

    images: [
      {
        url: "https://placehold.co/800x600?text=Toyota+Corolla",
      },
    ],

    status: "Approved",
    views: 120,
    isFeatured: true,
  },

  {
    brand: "Honda",
    model: "Civic",
    variant: "RS Turbo",
    manufacturingYear: 2023,

    price: 4200000,
    isNegotiable: false,

    specifications: {
      fuelType: "Petrol",
      transmission: "Automatic",
      engineCapacity: 1500,
      mileage: 8500,
      bodyType: "Sedan",
      driveType: "FWD",
      seatingCapacity: 5,
      exteriorColor: "Black",
    },

    condition: "Reconditioned",

    location: {
      city: "Chattogram",
      address: "GEC Circle, Chattogram",
    },

    description:
      "Stylish Honda Civic RS Turbo with a sporty exterior and premium interior.",

    images: [
      {
        url: "https://placehold.co/800x600?text=Honda+Civic",
      },
    ],

    status: "Approved",
    views: 250,
    isFeatured: true,
  },

  {
    brand: "BMW",
    model: "3 Series",
    variant: "330i",
    manufacturingYear: 2021,

    price: 6500000,
    isNegotiable: true,

    specifications: {
      fuelType: "Petrol",
      transmission: "Automatic",
      engineCapacity: 2000,
      mileage: 22000,
      bodyType: "Sedan",
      driveType: "RWD",
      seatingCapacity: 5,
      exteriorColor: "Blue",
    },

    condition: "Used",

    location: {
      city: "Dhaka",
      address: "Gulshan, Dhaka",
    },

    description:
      "Premium BMW 330i with excellent performance, luxury features, and comfortable seating.",

    images: [
      {
        url: "https://placehold.co/800x600?text=BMW+330i",
      },
    ],

    status: "Approved",
    views: 310,
    isFeatured: true,
  },

  {
    brand: "Tesla",
    model: "Model 3",
    variant: "Long Range",
    manufacturingYear: 2023,

    price: 7200000,
    isNegotiable: false,

    specifications: {
      fuelType: "Electric",
      transmission: "Automatic",
      mileage: 12000,
      bodyType: "Sedan",
      driveType: "AWD",
      seatingCapacity: 5,
      exteriorColor: "Red",
    },

    condition: "Used",

    location: {
      city: "Dhaka",
      address: "Banani, Dhaka",
    },

    description:
      "Tesla Model 3 Long Range with electric performance, modern technology, and premium features.",

    images: [
      {
        url: "https://placehold.co/800x600?text=Tesla+Model+3",
      },
    ],

    status: "Approved",
    views: 180,
    isFeatured: false,
  },

  {
    brand: "Hyundai",
    model: "Tucson",
    variant: "GLS",
    manufacturingYear: 2024,

    price: 4800000,
    isNegotiable: true,

    specifications: {
      fuelType: "Hybrid",
      transmission: "Automatic",
      engineCapacity: 1600,
      mileage: 5000,
      bodyType: "SUV",
      driveType: "FWD",
      seatingCapacity: 5,
      exteriorColor: "Silver",
    },

    condition: "Brand New",

    location: {
      city: "Rajshahi",
      address: "Shaheb Bazar, Rajshahi",
    },

    description:
      "Modern Hyundai Tucson with stylish design, spacious interior, and excellent comfort.",

    images: [
      {
        url: "https://placehold.co/800x600?text=Hyundai+Tucson",
      },
    ],

    status: "Approved",
    views: 90,
    isFeatured: false,
  },
];

module.exports = carSeedData;