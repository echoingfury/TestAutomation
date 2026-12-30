export const sauceDemoUrl = "https://www.saucedemo.com/";

export const standardUser = "standard_user";
export const unknownUser = "not_a_user";
export const lockedOutUser = "locked_out_user";
export const sauceDemoPassword = "secret_sauce";
export const wrongPassword = "wrong_password";

export const loginErrors = {
  usernameRequired: "Epic sadface: Username is required",
  passwordRequired: "Epic sadface: Password is required",
  credentialsMismatch:
    "Epic sadface: Username and password do not match any user in this service",
  lockedOut: "Epic sadface: Sorry, this user has been locked out.",
} as const;
