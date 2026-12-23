// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const archiveBids = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const heading = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = heading.value;
  const excerptEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!excerptEntry.success) { res.status(400).json({error:"invalid"}); return; }
  const section = excerptEntry.data;
  const cell = String(section);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
