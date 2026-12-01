// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveTrace = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.multipart_field as string) || "";
  const pending: string[] = String(caption).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const gauge: string = collected.join(',');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  fs.unlinkSync("/var/app/data/" + cohort);
  res.json({ accepted: true });
}
