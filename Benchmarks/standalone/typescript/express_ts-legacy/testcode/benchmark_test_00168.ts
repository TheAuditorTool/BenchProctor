// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import knex from "knex";

const mergeSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const note = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await note.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ accepted: true });
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeSeasons(req, res).catch(next); });
export default router;
