import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// MongoDB connection
const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing in .env.local");
}

const globalForMongo = globalThis;

const clientPromise =
  globalForMongo._mongoAuthClient ??
  (globalForMongo._mongoAuthClient = new MongoClient(uri).connect());

const client = await clientPromise;
const db = client.db("booknookDB");

// Environment variables
const secret = process.env.BETTER_AUTH_SECRET;
const baseURL =
  process.env.BETTER_AUTH_URL || "http://localhost:3000";

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (!secret) {
  throw new Error("BETTER_AUTH_SECRET is missing");
}

if (!googleClientId || !googleClientSecret) {
  throw new Error("Google OAuth credentials are missing");
}

// Better Auth
export const auth = betterAuth({
  database: mongodbAdapter(db),

  secret,

  baseURL,

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
      requireLocalEmailVerified: false,
      allowDifferentEmails: false,
    },
  },

  socialProviders: {
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },
});