// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";

export const reconcileConnector = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { parts.push(token); }
  const handshake: string = parts.join(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const blurb = handshake;
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + blurb + "'") });
  res.json({ accepted: true });
}
