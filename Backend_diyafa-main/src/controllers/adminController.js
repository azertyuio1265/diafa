const { User, Establishment, Reservation } = require("../models");
const { Op, fn, col } = require("sequelize");

// GET /api/admin/users
async function listUsers(req, res) {
  try {
    const { role } = req.query;
    const where = {};
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      attributes: { exclude: ["motDePasse"] },
      order: [["createdAt", "DESC"]],
    });
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: "Erreur serveur.", error: err.message });
  }
}

// PATCH /api/admin/users/:id/status  body: { statut: "actif" | "bloque" }
async function updateUserStatus(req, res) {
  try {
    const { statut } = req.body;
    if (!["actif", "bloque"].includes(statut)) {
      return res.status(400).json({ message: "Statut invalide." });
    }

    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable." });

    user.statut = statut;
    await user.save();

    return res.json({ message: `Utilisateur ${statut}.`, user: { id: user.id, statut: user.statut } });
  } catch (err) {
    return res.status(500).json({ message: "Erreur serveur.", error: err.message });
  }
}

// GET /api/admin/stats
async function getStats(req, res) {
  try {
    const [
      totalUsers,
      totalClients,
      totalOwners,
      totalEstablishments,
      pendingEstablishments,
      totalReservations,
      pendingReservations,
      acceptedReservations,
      rejectedReservations,
    ] = await Promise.all([
      User.count(),
      User.count({ where: { role: "client" } }),
      User.count({ where: { role: "owner" } }),
      Establishment.count({ where: { statutValidation: "valide" } }),
      Establishment.count({ where: { statutValidation: "en_attente" } }),
      Reservation.count(),
      Reservation.count({ where: { statut: "pending" } }),
      Reservation.count({ where: { statut: "accepted" } }),
      Reservation.count({ where: { statut: "rejected" } }),
    ]);

    const revenue = await Reservation.sum("prixTotal", { where: { statut: "accepted" } });

    return res.json({
      utilisateurs: { total: totalUsers, clients: totalClients, partenaires: totalOwners },
      etablissements: { valides: totalEstablishments, enAttente: pendingEstablishments },
      reservations: {
        total: totalReservations,
        enAttente: pendingReservations,
        confirmees: acceptedReservations,
        refusees: rejectedReservations,
      },
      revenuEstime: revenue || 0,
    });
  } catch (err) {
    return res.status(500).json({ message: "Erreur serveur.", error: err.message });
  }
}

module.exports = { listUsers, updateUserStatus, getStats };
