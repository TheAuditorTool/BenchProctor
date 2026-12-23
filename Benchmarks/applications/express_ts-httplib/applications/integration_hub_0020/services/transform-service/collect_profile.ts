// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const note = process.env.INTEGRATIONS_INPUT_0020 || "";
  const chunks: string[] = [];
  chunks.push(String(note));
  const handshake = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ accepted: true });
}
