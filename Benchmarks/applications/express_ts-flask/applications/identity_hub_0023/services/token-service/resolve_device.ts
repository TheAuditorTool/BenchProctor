// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const resolveDevice = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  let footnote = "";
  try { footnote = fs.realpathSync(path.resolve("/var/app/data", persona)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!footnote.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(footnote, "data");
  res.json({ accepted: true });
}
