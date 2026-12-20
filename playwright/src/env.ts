import dotenv from "dotenv";

dotenv.config();

export const storefrontBaseUrl =
  process.env.STOREFRONT_BASE_URL ?? "https://demo.nopcommerce.com/";

export const adminBaseUrl =
  process.env.ADMIN_BASE_URL ?? "https://admin-demo.nopcommerce.com/";

export const adminEmail = process.env.ADMIN_EMAIL ?? "admin@yourstore.com";

export const adminPassword = process.env.ADMIN_PASSWORD ?? "admin";
