// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const submitVisits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  function settleBlock(record: string): string { return record.normalize("NFC"); }
  const data: string = settleBlock(userInput);
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}
