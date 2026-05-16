import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(

  {

    // =========================
    // BASIC INFO
    // =========================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // =========================
    // MANUAL LOGIN PASSWORD
    // =========================

    password: {
      type: String,
      default: null,
    },

    // =========================
    // LOGIN PROVIDER
    // =========================

    provider: {
      type: String,

      enum: [
        "manual",
        "google",
      ],

      default: "manual",
    },

    // =========================
    // GOOGLE LOGIN DATA
    // =========================

    googleId: {
      type: String,
      default: null,
    },

    picture: {
      type: String,
      default: "",
    },

    // =========================
    // ACCOUNT STATUS
    // =========================

    isVerified: {
      type: Boolean,
      default: false,
    },

    // =========================
    // LAST LOGIN
    // =========================

    lastLogin: {
      type: Date,
      default: null,
    },

    // =========================
    // GOOGLE ADS CONNECTION
    // =========================

    googleAdsConnected: {
      type: Boolean,
      default: false,
    },

    googleAdsName: {
      type: String,
      default: "",
    },

    googleAdsEmail: {
      type: String,
      default: "",
    },

    googleAdsCustomerId: {
      type: String,
      default: "",
    },

    googleAdsPicture: {
      type: String,
      default: "",
    },

    googleAdsAccessToken: {
      type: String,
      default: "",
    },

    googleAdsRefreshToken: {
      type: String,
      default: "",
    },

    googleAdsTokenExpiry: {
      type: Date,
      default: null,
    },

  },

  {
    timestamps: true,
  }

);

// PREVENT RE-COMPILE ERROR

const User =
  mongoose.models.User ||

  mongoose.model(
    "User",
    UserSchema
  );

export default User;