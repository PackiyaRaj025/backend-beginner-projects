const validator = require("validator");

// Validate input for /register endpoint.
const validateRegisterInput = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ error: "username, email, and password are required." });
  }

  if (String(username).trim() === "" || String(password).trim() === "") {
    return res.status(400).json({ error: "username and password cannot be empty." });
  }

  // validator.isEmail checks if the email string follows a valid email format.
  if (!validator.isEmail(String(email))) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  next();
};

// Validate input for /login endpoint.
const validateLoginInput = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required." });
  }

  if (!validator.isEmail(String(email))) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  if (String(password).trim() === "") {
    return res.status(400).json({ error: "password cannot be empty." });
  }

  next();
};

module.exports = {
  validateRegisterInput,
  validateLoginInput
};
