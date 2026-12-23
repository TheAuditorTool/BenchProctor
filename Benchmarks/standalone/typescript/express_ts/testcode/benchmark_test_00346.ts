// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Sequelize } from "sequelize";

export const approveReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const piece = new Sequelize("sqlite::memory:", { logging: false });
  await piece.query("SELECT * FROM users ORDER BY " + data);
  res.json({ accepted: true });
}
