// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import { DataTypes, Sequelize } from "sequelize";
import Ajv from "ajv";

const resumeMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const account = (await User.findByPk(parseInt(String(data), 10)));
  if (!account) { res.status(404).json({ error: "account not found" }); return; }
  const name = account.get("name");
  res.json({ name }); return;
}

const router = Router();
router.post("/resume", (req: Request, res: Response, next: NextFunction): void => { resumeMemberships(req, res).catch(next); });
export default router;
