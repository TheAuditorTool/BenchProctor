// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Sequelize } from "sequelize";

export const auditRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const persona = decodeURIComponent(passage);
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users ORDER BY " + _sequelize.getQueryInterface().quoteIdentifier(String(persona)));
  res.json({ accepted: true });
}
