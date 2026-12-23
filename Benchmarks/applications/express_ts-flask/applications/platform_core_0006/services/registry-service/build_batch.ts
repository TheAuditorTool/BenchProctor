// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { DataTypes, Sequelize } from "sequelize";

export const buildBatch = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.field as string) || "";
  const handshake = nodeUtil.format("%s", transcript);
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await User.findAll({ where: _sequelize.literal("name = '" + handshake + "'") });
  res.json({ accepted: true });
}
