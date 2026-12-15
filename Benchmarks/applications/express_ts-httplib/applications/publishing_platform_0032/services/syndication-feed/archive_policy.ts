// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archivePolicy = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.query.id as string) || "";
  const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
  const byline = payload.value;
  fs.unlinkSync("/var/app/data/" + byline);
  res.json({ accepted: true });
}
