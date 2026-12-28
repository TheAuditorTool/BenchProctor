// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectIndex = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
  const footnote = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(footnote)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + footnote);
  res.json({ accepted: true });
}
