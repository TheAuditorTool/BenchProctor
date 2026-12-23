// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const holdSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const passage = new Sequelize("sqlite::memory:", { logging: false });
  const BundleRow = passage.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await BundleRow.findAll({ order: passage.literal(userInput) });
  res.json({ accepted: true });
}
