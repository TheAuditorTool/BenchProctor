// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const settleSegments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = content.value;
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}
