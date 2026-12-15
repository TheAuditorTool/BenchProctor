// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { DataTypes, Sequelize } from "sequelize";

export const annotateReport = async (req: Request, res: Response): Promise<void> => {
  const note = fs.readFileSync("/tmp/data", "utf8");
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(note);
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: persona } });
  res.json({ accepted: true });
}
