const bcrypt = require("bcrypt");
const db = require("../database");

// POST /register -> register a new user
const register = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Check whether username or email is already used by another account.
    const findUserQuery = "SELECT id FROM users WHERE username = ? OR email = ?";

    db.get(findUserQuery, [username.trim(), email.trim()], async (findErr, existingUser) => {
      if (findErr) {
        return res.status(500).json({ error: "Failed to check existing users." });
      }

      if (existingUser) {
        return res.status(409).json({ error: "Username or email already exists." });
      }

      // bcrypt.hash converts plain text password into a secure hashed value.
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const insertQuery =
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

      db.run(
        insertQuery,
        [username.trim(), email.trim(), hashedPassword],
        function insertCallback(insertErr) {
          if (insertErr) {
            return res.status(500).json({ error: "Failed to register user." });
          }

          return res.status(201).json({
            message: "User registered successfully.",
            userId: this.lastID
          });
        }
      );
    });
  } catch (error) {
    return res.status(500).json({ error: "Unexpected error during registration." });
  }
};

// POST /login -> authenticate user credentials
const login = (req, res) => {
  const { email, password } = req.body;

  const findUserQuery = "SELECT * FROM users WHERE email = ?";

  db.get(findUserQuery, [email.trim()], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: "Failed to login user." });
    }

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    // bcrypt.compare checks plain password against stored hashed password.
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    return res.status(200).json({ message: "Login successful." });
  });
};

module.exports = {
  register,
  login
};
