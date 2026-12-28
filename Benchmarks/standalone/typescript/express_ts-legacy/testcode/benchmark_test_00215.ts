// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { DataTypes, Sequelize } from "sequelize";

export const reviewEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const data = `${userInput}`;
  const clause = new Sequelize("sqlite::memory:", { logging: false });
  const BulletinExtent = clause.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const topicStrip = (await BulletinExtent.findByPk(parseInt(String(data), 10)));
  if (!topicStrip) { res.status(404).json({ error: "account not found" }); return; }
  const notice = topicStrip.get("name");
  res.json({ name: notice }); return;
}
