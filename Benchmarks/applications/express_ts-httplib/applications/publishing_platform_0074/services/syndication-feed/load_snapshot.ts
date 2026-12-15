// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Sequelize } from "sequelize";

export const loadSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = $1", { bind: [preface] });
  res.json({ accepted: true });
}
