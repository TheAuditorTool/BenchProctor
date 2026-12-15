// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";

export const resolveSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const persona: string = lines.join("\n");
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = :name"), replacements: { name: persona } });
  res.json({ accepted: true });
}
