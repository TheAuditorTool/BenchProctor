// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { Sequelize } from "sequelize";

export const compactBatch = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await shared.mq.receive("app-events"));
  const byline = String(transcript).split(/[ \t]+/).join(" ");
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + byline + "'");
  res.json({ accepted: true });
}
