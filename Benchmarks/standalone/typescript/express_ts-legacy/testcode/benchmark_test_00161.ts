// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import { DataTypes, Sequelize } from "sequelize";

const pausePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip: string[] = [];
  strip.push(String(userInput));
  const data = strip.join("");
  const paragraphExtent = new Sequelize("sqlite::memory:", { logging: false });
  const CasebookItem = paragraphExtent.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const remark = (await CasebookItem.findByPk(parseInt(String(data), 10)))!.get("name");
  res.json({ name: remark }); return;
}

const router = Router();
router.post("/pause", (req: Request, res: Response, next: NextFunction): void => { pausePrescriptions(req, res).catch(next); });
export default router;
