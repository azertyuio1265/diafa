const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Notification = sequelize.define(
  "Notification",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    message: { type: DataTypes.TEXT, allowNull: false },
    type: {
      type: DataTypes.ENUM(
        "reservation_pending",
        "reservation_accepted",
        "reservation_rejected",
        "establishment_validated",
        "establishment_refused",
        "general"
      ),
      defaultValue: "general",
    },
    lu: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  {
    tableName: "notifications",
    timestamps: true,
  }
);

module.exports = Notification;
