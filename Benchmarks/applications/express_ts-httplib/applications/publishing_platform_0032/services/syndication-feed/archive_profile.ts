// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Sequelize } from "sequelize";
import { createClient } from "redis";

export const archiveProfile = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subject = (await _cache.get("user_data")) || "";
  let byline;
  try { byline = JSON.parse(subject).value || ""; }
  catch (e) { byline = String(subject); }
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users ORDER BY " + _sequelize.getQueryInterface().quoteIdentifier(String(byline)));
  res.json({ accepted: true });
}
