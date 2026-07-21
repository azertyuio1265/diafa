import { DataTypes } from 'sequelize';
import sequelize from './db';

export const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nom: { type: DataTypes.STRING, allowNull: false },
    prenom: { type: DataTypes.STRING, allowNull: false },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    telephone: { type: DataTypes.STRING, allowNull: true },
    motDePasse: { type: DataTypes.STRING, allowNull: false },
    role: {
      type: DataTypes.ENUM('client', 'owner', 'admin'),
      defaultValue: 'client',
    },
    statut: {
      type: DataTypes.ENUM('actif', 'bloque'),
      defaultValue: 'actif',
    },
  },
  {
    tableName: 'users',
    timestamps: true,
  }
);

export const Establishment = sequelize.define(
  'Establishment',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nom: { type: DataTypes.STRING, allowNull: false },
    type: {
      type: DataTypes.ENUM('hotel', 'mraqed'),
      allowNull: false,
    },
    wilaya: { type: DataTypes.STRING, allowNull: false },
    ville: { type: DataTypes.STRING, allowNull: false },
    adresse: { type: DataTypes.STRING, allowNull: false },
    latitude: { type: DataTypes.FLOAT, allowNull: true },
    longitude: { type: DataTypes.FLOAT, allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    images: { type: DataTypes.JSONB, defaultValue: [] },
    statutValidation: {
      type: DataTypes.ENUM('en_attente', 'valide', 'refuse'),
      defaultValue: 'en_attente',
    },
    actif: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  {
    tableName: 'establishments',
    timestamps: true,
  }
);

export const Room = sequelize.define(
  'Room',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nomType: { type: DataTypes.STRING, allowNull: false },
    prixNuit: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    capacite: { type: DataTypes.INTEGER, defaultValue: 1 },
    nbDisponible: { type: DataTypes.INTEGER, defaultValue: 1 },
    images: { type: DataTypes.JSONB, defaultValue: [] },
    actif: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  {
    tableName: 'rooms',
    timestamps: true,
  }
);

export const Reservation = sequelize.define(
  'Reservation',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    dateDebut: { type: DataTypes.DATEONLY, allowNull: false },
    dateFin: { type: DataTypes.DATEONLY, allowNull: false },
    nbPersonnes: { type: DataTypes.INTEGER, defaultValue: 1 },
    prixTotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    statut: {
      type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'cancelled', 'completed'),
      defaultValue: 'pending',
    },
    motifRefus: { type: DataTypes.STRING, allowNull: true },
  },
  {
    tableName: 'reservations',
    timestamps: true,
  }
);

export const Review = sequelize.define(
  'Review',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    note: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
    commentaire: { type: DataTypes.TEXT, allowNull: true },
  },
  {
    tableName: 'reviews',
    timestamps: true,
  }
);

export const Notification = sequelize.define(
  'Notification',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    titre: { type: DataTypes.STRING, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    lu: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  {
    tableName: 'notifications',
    timestamps: true,
  }
);

// Associations
User.hasMany(Establishment, { foreignKey: 'ownerId', as: 'establishments' });
Establishment.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

Establishment.hasMany(Room, { foreignKey: 'establishmentId', as: 'rooms' });
Room.belongsTo(Establishment, { foreignKey: 'establishmentId', as: 'establishment' });

User.hasMany(Reservation, { foreignKey: 'clientId', as: 'reservations' });
Reservation.belongsTo(User, { foreignKey: 'clientId', as: 'client' });

Establishment.hasMany(Reservation, { foreignKey: 'establishmentId', as: 'reservations' });
Reservation.belongsTo(Establishment, { foreignKey: 'establishmentId', as: 'establishment' });

Room.hasMany(Reservation, { foreignKey: 'roomId', as: 'reservations' });
Reservation.belongsTo(Room, { foreignKey: 'roomId', as: 'room' });

User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Review, { foreignKey: 'clientId', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'clientId', as: 'client' });

Establishment.hasMany(Review, { foreignKey: 'establishmentId', as: 'reviews' });
Review.belongsTo(Establishment, { foreignKey: 'establishmentId', as: 'establishment' });
