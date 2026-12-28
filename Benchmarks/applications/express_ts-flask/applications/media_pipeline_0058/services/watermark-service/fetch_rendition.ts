// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

export const fetchRendition = async (req: Request, res: Response): Promise<void> => {
  const memo = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const tokens = String(memo).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + rendition + "'") });
  res.json({ accepted: true });
}
