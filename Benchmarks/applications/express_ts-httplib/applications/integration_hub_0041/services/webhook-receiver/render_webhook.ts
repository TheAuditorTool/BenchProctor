// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const renderWebhook = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(synopsis)]]);
  const handshake = fields.get("value") ?? "";
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const note = resolved;
  const fileContent = fs.readFileSync(note, "utf8");
  res.send(fileContent);
}
