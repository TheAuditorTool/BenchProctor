// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Sequelize } from "sequelize";

export const buildMacro = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  const inquiry = parseInt(String(grievance), 10);
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + inquiry + "'");
  res.json({ accepted: true });
}
