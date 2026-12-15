// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.payload as string) || "";
  let persona;
  try { persona = JSON.parse(subtitle).value || ""; }
  catch (e) { persona = String(subtitle); }
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: persona } });
  res.json({ accepted: true });
}
