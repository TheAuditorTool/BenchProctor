// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const synopsis = fs.readFileSync("/tmp/data", "utf8");
  let handshake;
  try { handshake = JSON.parse(synopsis).value || ""; }
  catch (e) { handshake = String(synopsis); }
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const orderColumn = '"' + String(handshake).replace(/"/g, '""') + '"';
  await User.findAll({ order: _sequelize.literal(orderColumn) });
  res.json({ accepted: true });
}
