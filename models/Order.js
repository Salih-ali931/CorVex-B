// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     items: [
//       {
//         productId: String,
//         name: String,
//         price: Number,
//         quantity: Number,
//       },
//     ],

//     totalAmount: {
//       type: Number,
//       required: true,
//     },

//     paymentMethod: {
//       type: String,
//       default: "COD",
//     },

//     deliveryAddress: {
//       name: String,
//       phone: String,
//       address: String,
//       city: String,
//       pincode: String,
//     },

//     status: {
//       type: String,
//       default: "Placed",
//     },
//   },
//   { timestamps: true }
// );

// // export default mongoose.model("Order", orderSchema);
// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     items: [
//       {
//         productId: String,
//         name: String,
//         price: Number,
//         quantity: Number,
//       },
//     ],

//     totalAmount: {
//       type: Number,
//       required: true,
//     },

//     paymentMethod: {
//       type: String,
//       default: "COD",
//     },

//     deliveryAddress: {
//       name: String,
//       phone: String,
//       address: String,
//       city: String,
//       pincode: String,
//     },

//     status: {
//       type: String,
//       default: "Placed",
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Order", orderSchema);


// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     // 🔗 Logged-in user
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },

//     // 🛒 Ordered products (MULTIPLE IDS)
//     items: [
//       {
//         productId: {
//           type: mongoose.Schema.Types.ObjectId, // id1, id2, id3...
//           ref: "Product",
//           required: true,
//         },

//         name: String,
//         price: Number,

//         quantity: {
//           type: Number,
//           default: 1,
//         },
//       },
//     ],

//     totalAmount: {
//       type: Number,
//       required: true,
//     },

//     paymentMethod: {
//       type: String,
//       enum: ["CARD", "UPI", "COD"],
//       default: "COD",
//     },

//     deliveryAddress: {
//       name: String,
//       phone: String,
//       address: String,
//       city: String,
//       pincode: String,
//     },

//     status: {
//       type: String,
//       default: "Placed",
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Order", orderSchema);



// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },

//     items: [
//       {
//         productId: {
//           type: String,        // ✅ STRING
//           required: true,
//         },

//         name: String,
//         price: Number,

//         quantity: {
//           type: Number,
//           default: 1,
//         },
//       },
//     ],

//     totalAmount: {
//       type: Number,
//       required: true,
//     },

//     paymentMethod: {
//       type: String,
//       enum: ["CARD", "UPI", "COD"],
//       default: "COD",
//     },

//     deliveryAddress: {
//       name: String,
//       phone: String,
//       address: String,
//       city: String,
//       pincode: String,
//     },

//     status: {
//       type: String,
//       default: "Placed",
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Order", orderSchema);
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ✅ FIXED ITEMS ARRAY
    items: [
      {
        productId: {
          type: String,
          required: true,
        },
        name: String,
        price: Number,
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["CARD", "UPI", "COD"],
      default: "COD",
    },

    // ✅ MATCH FRONTEND FIELD NAMES
    deliveryAddress: {
      name: { type: String, required: true },
      mobile: { type: String, required: true }, // ✅ FIX
      area: String,
      city: String,
      pincode: String,
    },

    status: {
      type: String,
      default: "Placed",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
