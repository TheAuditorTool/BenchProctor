// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const finalizeWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const sheet = zod.z.string().safeParse(requestValue);
  const userInput = sheet.success ? sheet.data : requestValue;
  const snapshotExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(userInput);
  if (!snapshotExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const entry = snapshotExtent.data;
  process.stderr.write("user action: " + String(entry) + "\n");
  res.json({ accepted: true });
}
