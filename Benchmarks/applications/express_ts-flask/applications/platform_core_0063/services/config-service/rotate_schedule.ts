// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rotateSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subtitle);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  fs.unlinkSync("/var/app/data/" + handshake);
  res.json({ accepted: true });
}
