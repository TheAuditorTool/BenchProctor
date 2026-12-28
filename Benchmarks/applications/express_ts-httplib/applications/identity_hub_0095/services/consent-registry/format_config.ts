// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const formatConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const persona: string = transform(passage);
  let footnote = "";
  try { footnote = fs.realpathSync(path.resolve("/var/app/data", persona)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!footnote.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(footnote, "data");
  res.json({ accepted: true });
}
