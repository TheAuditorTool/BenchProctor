// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateRoster = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(transcript).split("\n").forEach(collect);
  const handshake: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
