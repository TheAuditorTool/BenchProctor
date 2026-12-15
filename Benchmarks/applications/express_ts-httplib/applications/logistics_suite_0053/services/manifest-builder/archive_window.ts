// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Sequelize } from "sequelize";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  let parcel;
  try { parcel = JSON.parse(heading).value || ""; }
  catch (e) { parcel = String(heading); }
  const _coerced = parseInt(String(parcel), 10);
  const consignment = _coerced;
  const _sequelize = ((globalThis as unknown as { _sequelize?: InstanceType<typeof Sequelize> })._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + consignment + "'");
  res.json({ accepted: true });
}
