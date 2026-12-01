// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditHeader = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["user-agent"] as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(passage);
  const handshake: string = readInput();
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + caption + "</section>"); return;
}
