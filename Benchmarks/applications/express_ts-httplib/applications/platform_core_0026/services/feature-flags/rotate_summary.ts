// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rotateSummary = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const fields = new Map([["value", String(note)]]);
  const persona = fields.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + handshake);
  res.json({ accepted: true });
}
