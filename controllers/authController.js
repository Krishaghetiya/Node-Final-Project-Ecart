const User = require("../models/User");
const Product = require("../models/Product");
const { loginUser } = require("../middleware/authMiddleware");


const signup = async (req, res) => {
  try {
    await User.create(req.body);
    res.redirect("/login");
  } catch (error) {
    console.error("Signup error:", error.message);
    res.render("signup", { error: "Error creating account. Email may already exist." });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (user) {
      loginUser();
      res.redirect("/product");
    } else {
      res.render("login", {
        error: "Invalid email or password"
      });
    }
  } catch (error) {
    console.error("Login error:", error.message);
    res.render("login", { error: "An error occurred during login." });
  }
};


const signupPage = (req, res) => {
  res.render("signup", { error: null });
};

const loginPage = (req, res) => {
  res.render("login", { error: null });
};

module.exports = {
  signup,
  login,
  signupPage,
  loginPage
};
