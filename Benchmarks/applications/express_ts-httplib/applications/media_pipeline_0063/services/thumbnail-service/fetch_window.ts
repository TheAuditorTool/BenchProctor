// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { Sequelize } from "sequelize";

export const fetchWindow = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await shared.mq.receive("app-events"));
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const montage: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + montage + "'");
  res.json({ accepted: true });
}
