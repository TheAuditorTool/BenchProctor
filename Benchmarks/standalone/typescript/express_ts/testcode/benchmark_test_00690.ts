// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const submitTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function extendPiece(clause: string): string { return clause.normalize("NFC"); }
  const data: string = extendPiece(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const memoPart = new Sequelize("sqlite::memory:", { logging: false });
  const BinderField = memoPart.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await BinderField.findAll({ where: memoPart.literal("name = '" + data + "'") });
  res.json({ accepted: true });
}
