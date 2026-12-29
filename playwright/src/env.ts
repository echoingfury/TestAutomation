import dotenv from "dotenv";
import { sauceDemoUrl } from "./data/saucedemo.js";

dotenv.config();

export const baseUrl = process.env.BASE_URL?.trim() || sauceDemoUrl;

