export const sauceDemoUrl = "https://www.saucedemo.com/";
export const sauceLabsUrl = "https://saucelabs.com/";

export const standardUser = "standard_user";
export const unknownUser = "not_a_user";
export const lockedOutUser = "locked_out_user";
export const sauceDemoPassword = "secret_sauce";
export const wrongPassword = "wrong_password";

export const checkoutShopper = {
  firstName: "Jane",
  lastName: "Doe",
  postalCode: "11000",
} as const;

export const checkoutErrors = {
  firstNameRequired: "Error: First Name is required",
  lastNameRequired: "Error: Last Name is required",
  postalCodeRequired: "Error: Postal Code is required",
} as const;

export const checkoutCopy = {
  payment: "SauceCard #31337",
  shipping: "Free Pony Express Delivery!",
} as const;

export const backpackOnesieTotals = {
  itemTotal: "$37.98",
  tax: "$3.04",
  total: "$41.02",
} as const;

export const onesieTotals = {
  itemTotal: "$7.99",
  tax: "$0.64",
  total: "$8.63",
} as const;

export const bikeLightTotals = {
  itemTotal: "$9.99",
  tax: "$0.80",
  total: "$10.79",
} as const;

export const loginErrors = {
  usernameRequired: "Epic sadface: Username is required",
  passwordRequired: "Epic sadface: Password is required",
  credentialsMismatch:
    "Epic sadface: Username and password do not match any user in this service",
  lockedOut: "Epic sadface: Sorry, this user has been locked out.",
} as const;

export const inventorySort = {
  nameAscending: "Name (A to Z)",
  nameDescending: "Name (Z to A)",
  priceLowToHigh: "Price (low to high)",
  priceHighToLow: "Price (high to low)",
} as const;

export const standardProducts = [
  {
    name: "Sauce Labs Backpack",
    description:
      "carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.",
    price: "$29.99",
    detailsUrl: "inventory-item.html?id=4",
  },
  {
    name: "Sauce Labs Bike Light",
    description:
      "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: "$9.99",
    detailsUrl: "inventory-item.html?id=0",
  },
  {
    name: "Sauce Labs Bolt T-Shirt",
    description:
      "Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.",
    price: "$15.99",
    detailsUrl: "inventory-item.html?id=1",
  },
  {
    name: "Sauce Labs Fleece Jacket",
    description:
      "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
    price: "$49.99",
    detailsUrl: "inventory-item.html?id=5",
  },
  {
    name: "Sauce Labs Onesie",
    description:
      "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
    price: "$7.99",
    detailsUrl: "inventory-item.html?id=2",
  },
  {
    name: "Test.allTheThings() T-Shirt (Red)",
    description:
      "This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.",
    price: "$15.99",
    detailsUrl: "inventory-item.html?id=3",
  },
] as const;

export const sauceLabsBackpack = standardProducts[0];
export const sauceLabsBikeLight = standardProducts[1];
export const sauceLabsOnesie = standardProducts[4];

export const priceLowToHighOrder = [
  "Sauce Labs Onesie",
  "Sauce Labs Bike Light",
  "Sauce Labs Bolt T-Shirt",
  "Test.allTheThings() T-Shirt (Red)",
  "Sauce Labs Backpack",
  "Sauce Labs Fleece Jacket",
] as const;

export const priceHighToLowOrder = [
  "Sauce Labs Fleece Jacket",
  "Sauce Labs Backpack",
  "Sauce Labs Bolt T-Shirt",
  "Test.allTheThings() T-Shirt (Red)",
  "Sauce Labs Bike Light",
  "Sauce Labs Onesie",
] as const;
