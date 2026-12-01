// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { DataTypes, Sequelize } from "sequelize";

export const auditCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await shared.mq.receive("app-events"));
  const gauge = String(subtitle).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ order: _sequelize.literal(cohort) });
  res.json({ accepted: true });
}
