// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const buildReport = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.DELIVERY_INPUT_0016 || "";
  const parts: string[] = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const summary: string = parts.join(',');
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(summary);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const caption = _parsed.data;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
