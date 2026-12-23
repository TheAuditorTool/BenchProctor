// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { DataTypes, Sequelize } from "sequelize";

export const verifySchedule = async (req: Request, res: Response): Promise<void> => {
  const blurb = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const handshake = nodeUtil.format("%s", blurb);
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: handshake } });
  res.json({ accepted: true });
}
