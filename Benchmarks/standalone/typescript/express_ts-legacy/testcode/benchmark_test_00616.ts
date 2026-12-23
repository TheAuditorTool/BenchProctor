// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reassignPickups = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const pageLine = String(req.query.zoom ?? "1");
  const note = parseFloat(String(pageLine));
  res.set("X-Zoom", String(note));
  const subject = userInput;
  const data = (subject && subject.length > 0) ? subject : 'default';
  const text = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!text.success) { res.status(400).json({error:"invalid"}); return; }
  const textRow = text.data;
  req.app.locals.announcement = String(textRow);
  res.json({ accepted: true });
}
