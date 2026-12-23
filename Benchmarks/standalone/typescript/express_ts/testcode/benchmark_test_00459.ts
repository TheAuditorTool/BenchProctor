// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const createAgreements = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const element = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = element.value;
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}
