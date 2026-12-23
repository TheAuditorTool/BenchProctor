// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reserveProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const note = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!note.success) { res.status(400).json({error:"invalid"}); return; }
  const sheetBatch = note.data;
  req.app.set("announcement", String(sheetBatch));
  res.json({ accepted: true });
}
