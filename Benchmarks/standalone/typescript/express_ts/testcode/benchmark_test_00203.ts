// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const reassignCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.multipart_field as string) || "";
  const sheet = String(req.query.timezone ?? "UTC");
  const itemStack = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(sheet);
  if (!itemStack.success) { res.status(400).json({error:"invalid"}); return; }
  const entry = itemStack.data;
  res.set("X-Timezone", entry);
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(userInput) + "\n");
  res.json({ accepted: true });
}
