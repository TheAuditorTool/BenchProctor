// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import Ajv from "ajv";

export const reconcilePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const excerpt = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!excerpt.success) { res.status(400).json({error:"invalid"}); return; }
  const passagePiece = excerpt.data;
  fs.appendFileSync("report.csv", passagePiece + ",ok\n");
  res.json({ status: "ok" });
}
