// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const cancelWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = new Sequelize("sqlite::memory:", { logging: false });
  const BundlePiece = piece.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await BundlePiece.findAll({ where: piece.literal("name = '" + userInput + "'") });
  res.json({ accepted: true });
}
