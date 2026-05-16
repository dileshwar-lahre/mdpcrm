import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI;

// CHECK ENV

if (!MONGODB_URI) {

  throw new Error(
    "Please add MONGODB_URI in .env.local"
  );

}

// GLOBAL CACHE

let cached =
  global.mongoose;

if (!cached) {

  cached =
    global.mongoose = {

      conn: null,

      promise: null,

    };

}

// DATABASE CONNECT FUNCTION

export async function connectDB() {

  // ALREADY CONNECTED

  if (cached.conn) {

    return cached.conn;

  }

  // CREATE NEW CONNECTION

  if (!cached.promise) {

    const opts = {

      bufferCommands: false,

    };

    cached.promise =
      mongoose
        .connect(
          MONGODB_URI,
          opts
        )
        .then((mongoose) => {

          console.log(
            "MongoDB Connected 🚀"
          );

          return mongoose;

        });

  }

  try {

    cached.conn =
      await cached.promise;

  }

  catch (error) {

    cached.promise = null;

    console.log(
      "MongoDB Error ❌",
      error
    );

    throw error;

  }

  return cached.conn;

}