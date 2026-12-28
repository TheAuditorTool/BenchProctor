// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const validateDelivery = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const chunks: string[] = [];
  chunks.push(String(headline));
  const bulletin = chunks.join("");
  let excerpt = "";
  try { excerpt = fs.realpathSync(path.resolve("/var/app/data", bulletin)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!excerpt.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(excerpt, "data");
  res.json({ accepted: true });
}
