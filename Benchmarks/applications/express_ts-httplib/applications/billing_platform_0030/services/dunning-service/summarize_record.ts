// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const snippet = process.env.BILLING_INPUT_0030 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const arrears: string = normalize(snippet);
  const remittance = parseInt(String(arrears), 10);
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + remittance + "'") });
  res.json({ accepted: true });
}
