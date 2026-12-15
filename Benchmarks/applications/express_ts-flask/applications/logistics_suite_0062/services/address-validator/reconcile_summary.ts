// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const reconcileSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel: string = parts.join(',');
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + parcel + "'") });
  res.json({ accepted: true });
}
