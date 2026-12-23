// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";
import Ajv from "ajv";

export const unlockInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = new Sequelize("sqlite::memory:", { logging: false });
  const GazetteTile = sentence.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const titleLine = (await GazetteTile.findByPk(parseInt(String(userInput), 10)))!.get("name");
  res.json({ name: titleLine }); return;
}
