// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";

export const assignEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(req.query.timezone ?? "UTC");
  const textRow = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(part);
  if (!textRow.success) { res.status(400).json({error:"invalid"}); return; }
  const subject = textRow.data;
  res.set("X-Timezone", subject);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}
