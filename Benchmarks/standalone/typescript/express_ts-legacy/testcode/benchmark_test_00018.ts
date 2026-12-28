// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import knex from "knex";
import Ajv from "ajv";

const reopenMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const section = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const passageSlip = '"' + String(data).replace(/"/g, '""') + '"';
  await section.select("id", "name").from("users").orderByRaw(passageSlip);
  res.json({ accepted: true });
}

const router = Router();
router.post("/reopen", (req: Request, res: Response, next: NextFunction): void => { reopenMenus(req, res).catch(next); });
export default router;
