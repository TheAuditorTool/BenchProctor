// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const tagline = ((req as any).files?.[0]?.originalname as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(tagline);
  const ledger: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(ledger))) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = ledger;
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ order: _sequelize.literal(disbursement) });
  res.json({ accepted: true });
}
