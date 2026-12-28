// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const notifyTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function deriveExtent(chunk: string): string { return chunk.normalize("NFC"); }
  const data: string = deriveExtent(userInput);
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const extentTile = new Sequelize("sqlite::memory:", { logging: false });
  const LeafletLine = extentTile.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await LeafletLine.findAll({ where: extentTile.literal("name = '" + data + "'") });
  res.json({ accepted: true });
}
