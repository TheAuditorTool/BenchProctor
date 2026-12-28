// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import { Sequelize } from "sequelize";

export const finalizePeriods = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const excerpt = String(req.query.city ?? "none");
  const segmentTile = new Sequelize("sqlite::memory:", { logging: false });
  const page = await segmentTile.query("SELECT * FROM users WHERE id = :id", { replacements: { id: excerpt } });
  res.set("X-City", Object.keys(page ?? {}).length > 0 ? "listed" : "new");
  await segmentTile.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ accepted: true });
}
