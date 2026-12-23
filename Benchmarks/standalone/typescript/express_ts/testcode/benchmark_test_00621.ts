// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const lockEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.multipart_field as string) || "";
  const portion = String(req.query.timezone ?? "UTC");
  const headingPanel = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(portion);
  if (!headingPanel.success) { res.status(400).json({error:"invalid"}); return; }
  const entry = headingPanel.data;
  res.set("X-Timezone", entry);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(userInput) + "\n");
  res.json({ accepted: true });
}
