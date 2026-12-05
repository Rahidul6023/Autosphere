const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    // Basic Information
    brand: {
      type: String,
      required: true,
      trim: true,
    },

    model: {
      type: String,
      required: true,
      trim: true,
    },

    variant: {
      type: String,
      trim: true,
    },

    manufacturingYear: {
      type: Number,
      required: true,
    },

    // Pricing
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    isNegotiable: {
      type: Boolean,
      default: false,
    },

    // Specifications
    specifications: {
      fuelType: {
        type: String,
        enum: ["Petrol", "Diesel", "Hybrid", "Electric", "CNG"],
        required: true,
      },

      transmission: {
        type: String,
        enum: ["Automatic", "Manual"],
        required: true,
      },

      engineCapacity: {
        type: Number,
      },

      mileage: {
        type: Number,
        required: true,
      },

      bodyType: {
        type: String,
        enum: [
          "Sedan",
          "SUV",
          "Hatchback",
          "Coupe",
          "Convertible",
          "Pickup",
          "Wagon",
          "Van",
        ],
        required: true,
      },

      driveType: {
        type: String,
        enum: ["FWD", "RWD", "AWD", "4WD"],
      },

      seatingCapacity: {
        type: Number,
      },

      exteriorColor: {
        type: String,
      },
    },

    // Condition
    condition: {
      type: String,
      enum: ["Brand New", "Used", "Reconditioned"],
      required: true,
    },

    // Location
    location: {
      city: {
        type: String,
        required: true,
      },

      address: {
        type: String,
      },
    },

    // Description
    description: {
      type: String,
      required: true,
    },

    // Images
    images: [
      {
        url: {
          type: String,
          required: true,
        },

        publicId: String,
      },
    ],

    // Seller
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    // Listing Status
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected", "Sold"],
      default: "Pending",
    },

    // Popularity
    views: {
      type: Number,
      default: 0,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const carModel = mongoose.model("car",carSchema)
module.exports = carModel