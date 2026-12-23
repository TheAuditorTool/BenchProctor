// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import { DataSource } from "typeorm";

const tallyTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip: string[] = [];
  strip.push(String(userInput));
  const data = strip.join("");
  const notePage = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await notePage.initialize();
  const phrase = (await notePage.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne());
  if (!phrase) { res.status(404).json({ error: "account not found" }); return; }
  const text = phrase.name;
  res.json({ name: text }); return;
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyTours(req, res).catch(next); });
export default router;
