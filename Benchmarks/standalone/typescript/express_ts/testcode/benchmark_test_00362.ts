// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const rateArticles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const fingerprint = crypto.createHash("sha256").update(String(userInput)).digest("hex");
  res.json({ fingerprint }); return;
}
