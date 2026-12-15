// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Sequelize } from "sequelize";
import { createClient } from "redis";

export const rotateBatch = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const footnote = (await _cache.get("user_data")) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(footnote);
  const _coerced = parseInt(String(remittance), 10);
  const arrears = _coerced;
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + arrears + "'");
  res.json({ accepted: true });
}
