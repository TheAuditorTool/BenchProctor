// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const collectTicket = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const note = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const grievance: string = lines.join("\n");
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: grievance } });
  res.json({ accepted: true });
}
