// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { DataTypes, Sequelize } from "sequelize";

export const detailRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const settlePart = (quote: string): string => quote.trim();
  const data: string = settlePart(userInput);
  const segmentSlip = new Sequelize("sqlite::memory:", { logging: false });
  const CasebookPage = segmentSlip.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await CasebookPage.findAll({ where: segmentSlip.literal("name = :name"), replacements: { name: data } });
  res.json({ accepted: true });
}
