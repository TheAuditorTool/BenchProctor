// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rotateQuota = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.multipart_field as string) || "";
  const payload = { get value() { return note; } };
  const handshake = payload.value;
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  fs.writeFileSync("/var/uploads/" + persona, "data");
  res.json({ accepted: true });
}
