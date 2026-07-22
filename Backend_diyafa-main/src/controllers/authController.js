const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { generateToken } = require("../utils/jwt");

// POST /api/auth/register
async function register(req, res) {
  try {
    const { nom, prenom, email, telephone, motDePasse, role } = req.body;

    if (!nom || !prenom || !email || !motDePasse) {
      return res.status(400).json({ message: "Champs obligatoires manquants." });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: "Cet email est deja utilise." });
    }

    // Seuls "client" et "owner" peuvent s'auto-inscrire. "admin" est cree manuellement.
    const finalRole = role === "owner" ? "owner" : "client";

    const hashed = await bcrypt.hash(motDePasse, 10);

    const user = await User.create({
      nom,
      prenom,
      email,
      telephone,
      motDePasse: hashed,
      role: finalRole,
    });

    const token = generateToken(user);

    return res.status(201).json({
      message: "Inscription reussie.",
      token,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Erreur serveur.", error: err.message });
  }
}

// POST /api/auth/login
async function login(req, res) {
  try {
    const { email, motDePasse } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    const match = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!match) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    if (user.statut === "bloque") {
      return res.status(403).json({ message: "Compte bloque. Contactez le support." });
    }

    const token = generateToken(user);

    return res.json({
      message: "Connexion reussie.",
      token,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Erreur serveur.", error: err.message });
  }
}

// GET /api/auth/me
async function me(req, res) {
  const { id, nom, prenom, email, telephone, role } = req.user;
  return res.json({ id, nom, prenom, email, telephone, role });
}

module.exports = { register, login, me };
