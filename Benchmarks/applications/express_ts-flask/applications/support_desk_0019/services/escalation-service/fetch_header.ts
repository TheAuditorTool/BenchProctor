// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

export const fetchHeader = async (req: Request, res: Response): Promise<void> => {
  const note = fs.readFileSync("/tmp/data", "utf8");
  const parts: string[] = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + grievance + "'") });
  res.json({ accepted: true });
}
